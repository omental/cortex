import type { InvoiceDiscountType, InvoicePaymentMethod, InvoiceStatus } from "@prisma/client";

export type InvoiceLineItemDraft = {
  id?: string;
  sortOrder: number;
  itemName: string;
  description: string;
  quantity: string;
  unitPrice: string;
  taxRate: string;
  itemDiscount: string;
};

export type InvoiceSummaryDraft = {
  subtotal: string;
  taxTotal: string;
  discountType: InvoiceDiscountType;
  discountValue: string;
  shippingAmount: string;
  total: string;
  amountPaid: string;
  balanceDue: string;
};

export type InvoiceFormValues = {
  id?: string;
  clientId?: string | null;
  invoiceNumber: string;
  status: InvoiceStatus;
  issueDate: string;
  dueDate: string;
  currency: string;
  referenceNumber: string;
  billingName: string;
  billingCompany: string;
  billingEmail: string;
  billingPhone: string;
  billingAddress: string;
  billingTaxId: string;
  companyLogoUrl: string;
  notes: string;
  terms: string;
  footerNote: string;
  paymentInstructions: string;
  discountType: InvoiceDiscountType;
  discountValue: string;
  shippingAmount: string;
  amountPaid: string;
  lineItems: InvoiceLineItemDraft[];
};

export type InvoiceFilterStatus = InvoiceStatus | "ALL";

export type InvoiceActionErrors = {
  invoiceNumber?: string;
  billingName?: string;
  billingEmail?: string;
  billingAddress?: string;
  issueDate?: string;
  dueDate?: string;
  currency?: string;
  lineItems?: string;
  amountPaid?: string;
  paymentDate?: string;
  paymentAmount?: string;
  form?: string;
};

export type InvoicePaymentStateFilter = "ALL" | "UNPAID" | "PARTIALLY_PAID" | "PAID";

export type InvoicePaymentFormValues = {
  paymentDate: string;
  amount: string;
  paymentMethod: InvoicePaymentMethod;
  transactionReference: string;
  notes: string;
};
