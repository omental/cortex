import type { InvoiceDiscountType } from "@prisma/client";

import type { InvoiceLineItemDraft } from "@/types/invoice";

export type CalculatedInvoiceLineItem = {
  sortOrder: number;
  itemName: string;
  description: string | null;
  quantity: number;
  unitPrice: number;
  taxRate: number;
  itemDiscount: number;
  lineSubtotal: number;
  lineTax: number;
  lineTotal: number;
};

export type InvoiceComputationResult = {
  lineItems: CalculatedInvoiceLineItem[];
  subtotal: number;
  taxTotal: number;
  discountAmount: number;
  shippingAmount: number;
  total: number;
  amountPaid: number;
  balanceDue: number;
};

export function roundCurrency(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function parseNumberLike(value: string | number | null | undefined) {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : Number.NaN;
  }

  if (typeof value !== "string") {
    return Number.NaN;
  }

  const normalized = value.trim().replace(/,/g, "");

  if (!normalized) {
    return 0;
  }

  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : Number.NaN;
}

export function formatMoneyInput(value: number) {
  return roundCurrency(value).toFixed(2);
}

export function calculateInvoiceTotals(input: {
  lineItems: InvoiceLineItemDraft[];
  discountType: InvoiceDiscountType;
  discountValue: string | number;
  shippingAmount: string | number;
  amountPaid: string | number;
}) {
  const lineItems = input.lineItems.map((item, index) => {
    const quantity = roundCurrency(parseNumberLike(item.quantity));
    const unitPrice = roundCurrency(parseNumberLike(item.unitPrice));
    const taxRate = roundCurrency(parseNumberLike(item.taxRate));
    const itemDiscount = roundCurrency(parseNumberLike(item.itemDiscount));
    const grossLineAmount = roundCurrency(quantity * unitPrice);
    const safeDiscount = roundCurrency(Math.min(Math.max(itemDiscount, 0), grossLineAmount));
    const lineSubtotal = roundCurrency(Math.max(grossLineAmount - safeDiscount, 0));
    const lineTax = roundCurrency(lineSubtotal * (Math.max(taxRate, 0) / 100));
    const lineTotal = roundCurrency(lineSubtotal + lineTax);

    return {
      sortOrder: item.sortOrder ?? index,
      itemName: item.itemName.trim(),
      description: item.description.trim() ? item.description.trim() : null,
      quantity,
      unitPrice,
      taxRate: Math.max(taxRate, 0),
      itemDiscount: safeDiscount,
      lineSubtotal,
      lineTax,
      lineTotal,
    };
  });

  const subtotal = roundCurrency(lineItems.reduce((sum, item) => sum + item.lineSubtotal, 0));
  const taxTotal = roundCurrency(lineItems.reduce((sum, item) => sum + item.lineTax, 0));
  const discountValue = roundCurrency(Math.max(parseNumberLike(input.discountValue), 0));
  const shippingAmount = roundCurrency(Math.max(parseNumberLike(input.shippingAmount), 0));
  const amountPaid = roundCurrency(Math.max(parseNumberLike(input.amountPaid), 0));

  const discountAmount =
    input.discountType === "PERCENTAGE"
      ? roundCurrency(subtotal * (Math.min(discountValue, 100) / 100))
      : input.discountType === "FLAT"
        ? roundCurrency(Math.min(discountValue, subtotal))
        : 0;

  const total = roundCurrency(Math.max(subtotal - discountAmount + taxTotal + shippingAmount, 0));
  const balanceDue = roundCurrency(Math.max(total - amountPaid, 0));

  return {
    lineItems,
    subtotal,
    taxTotal,
    discountAmount,
    shippingAmount,
    total,
    amountPaid,
    balanceDue,
  } satisfies InvoiceComputationResult;
}
