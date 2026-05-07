import {
  InvoiceDiscountType,
  InvoicePaymentMethod,
  type InvoiceStatus,
  Prisma,
  type User,
} from "@prisma/client";

import { calculateInvoiceTotals, formatMoneyInput, roundCurrency } from "@/lib/invoice-calculations";
import { prisma } from "@/lib/prisma";
import type {
  InvoiceActionErrors,
  InvoiceFilterStatus,
  InvoiceFormValues,
  InvoiceLineItemDraft,
  InvoicePaymentStateFilter,
} from "@/types/invoice";

const DEFAULT_PAGE_SIZE = 10;

export const INVOICE_PAYMENT_METHOD_OPTIONS: { value: InvoicePaymentMethod; label: string }[] = [
  { value: "BANK_TRANSFER", label: "Bank Transfer" },
  { value: "CASH", label: "Cash" },
  { value: "CARD", label: "Card" },
  { value: "MOBILE_PAYMENT", label: "Mobile Payment" },
  { value: "OTHER", label: "Other" },
];

export type InvoiceListItem = {
  id: string;
  invoiceNumber: string;
  status: InvoiceStatus;
  issueDate: Date;
  dueDate: Date;
  currency: string;
  total: string;
  amountPaid: string;
  balanceDue: string;
  billingName: string;
  billingEmail: string;
  createdAt: Date;
  updatedAt: Date;
  createdBy: Pick<User, "id" | "name" | "email">;
};

export type InvoiceListResult = {
  invoices: InvoiceListItem[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

export type InvoicePaymentRecord = {
  id: string;
  paymentDate: Date;
  amount: string;
  paymentMethod: InvoicePaymentMethod;
  transactionReference: string | null;
  notes: string | null;
  recordedBy: Pick<User, "id" | "name" | "email">;
  createdAt: Date;
  updatedAt: Date;
};

export type InvoiceDetailRecord = {
  id: string;
  clientId: string | null;
  invoiceNumber: string;
  status: InvoiceStatus;
  issueDate: Date;
  dueDate: Date;
  currency: string;
  referenceNumber: string | null;
  subtotal: string;
  taxTotal: string;
  discountType: InvoiceDiscountType;
  discountValue: string;
  shippingAmount: string;
  total: string;
  amountPaid: string;
  balanceDue: string;
  notes: string | null;
  terms: string | null;
  footerNote: string | null;
  paymentInstructions: string | null;
  billingName: string;
  billingCompany: string | null;
  billingEmail: string;
  billingPhone: string | null;
  billingAddress: string;
  billingTaxId: string | null;
  companyLogoUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
  cancelledAt: Date | null;
  createdBy: Pick<User, "id" | "name" | "email">;
  lineItems: {
    id: string;
    sortOrder: number;
    itemName: string;
    description: string | null;
    quantity: string;
    unitPrice: string;
    taxRate: string;
    itemDiscount: string;
    lineTotal: string;
  }[];
  payments: InvoicePaymentRecord[];
};

export type ValidatedInvoiceInput = Omit<InvoiceFormValues, "lineItems" | "amountPaid"> & {
  lineItems: InvoiceLineItemDraft[];
};

function normalizeOptionalString(value: string | null | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

function formatDecimal(value: Prisma.Decimal | number) {
  return new Prisma.Decimal(value).toFixed(2);
}

function parseDateString(value: string) {
  const trimmed = value.trim();
  if (!trimmed) {
    return null;
  }

  const date = new Date(trimmed);
  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return date;
}

function normalizeCurrency(value: string) {
  return value.trim().toUpperCase() || "USD";
}

function parseInvoiceStatus(value: string): InvoiceStatus {
  switch (value) {
    case "SENT":
      return "SENT";
    case "PARTIALLY_PAID":
      return "PARTIALLY_PAID";
    case "PAID":
      return "PAID";
    case "CANCELLED":
      return "CANCELLED";
    default:
      return "DRAFT";
  }
}

function parseDiscountType(value: string): InvoiceDiscountType {
  switch (value) {
    case "FLAT":
      return "FLAT";
    case "PERCENTAGE":
      return "PERCENTAGE";
    default:
      return "NONE";
  }
}

export function parseInvoicePaymentMethod(value: string): InvoicePaymentMethod {
  switch (value) {
    case "BANK_TRANSFER":
      return "BANK_TRANSFER";
    case "CASH":
      return "CASH";
    case "CARD":
      return "CARD";
    case "MOBILE_PAYMENT":
      return "MOBILE_PAYMENT";
    default:
      return "OTHER";
  }
}

export function getInvoicePaymentMethodLabel(value: InvoicePaymentMethod) {
  return INVOICE_PAYMENT_METHOD_OPTIONS.find((option) => option.value === value)?.label ?? "Other";
}

function parseLineItemsJson(raw: string) {
  try {
    const parsed = JSON.parse(raw) as unknown;

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.map((item, index) => {
      const record = (item ?? {}) as Record<string, unknown>;

      return {
        id: typeof record.id === "string" ? record.id : undefined,
        sortOrder: typeof record.sortOrder === "number" ? record.sortOrder : index,
        itemName: typeof record.itemName === "string" ? record.itemName : "",
        description: typeof record.description === "string" ? record.description : "",
        quantity: typeof record.quantity === "string" ? record.quantity : String(record.quantity ?? ""),
        unitPrice: typeof record.unitPrice === "string" ? record.unitPrice : String(record.unitPrice ?? ""),
        taxRate: typeof record.taxRate === "string" ? record.taxRate : String(record.taxRate ?? ""),
        itemDiscount:
          typeof record.itemDiscount === "string" ? record.itemDiscount : String(record.itemDiscount ?? ""),
      } satisfies InvoiceLineItemDraft;
    });
  } catch {
    return [];
  }
}

function resolveInvoiceStatus(input: {
  requestedStatus: InvoiceStatus;
  amountPaid: number;
  total: number;
  cancelledAt?: Date | null;
}) {
  if (input.requestedStatus === "CANCELLED" || input.cancelledAt) {
    return "CANCELLED" as const;
  }

  if (input.amountPaid >= input.total && input.total > 0) {
    return "PAID" as const;
  }

  if (input.amountPaid > 0) {
    return "PARTIALLY_PAID" as const;
  }

  return input.requestedStatus === "SENT" ? "SENT" : "DRAFT";
}

function getDateRange(input?: { dateFrom?: string; dateTo?: string }) {
  const dateFrom = input?.dateFrom?.trim() ? parseDateString(input.dateFrom) : null;
  const dateToRaw = input?.dateTo?.trim() ? parseDateString(input.dateTo) : null;

  if (!dateFrom && !dateToRaw) {
    return undefined;
  }

  const dateTo = dateToRaw ? new Date(dateToRaw) : null;

  if (dateTo) {
    dateTo.setHours(23, 59, 59, 999);
  }

  return {
    ...(dateFrom ? { gte: dateFrom } : {}),
    ...(dateTo ? { lte: dateTo } : {}),
  };
}

async function getInvoicePaymentAggregate(invoiceId: string) {
  const aggregate = await prisma.invoicePayment.aggregate({
    where: { invoiceId },
    _sum: { amount: true },
  });

  return roundCurrency(Number(aggregate._sum.amount ?? 0));
}

async function recalculateInvoicePaymentState(
  tx: Prisma.TransactionClient,
  invoiceId: string,
  input?: {
    requestedStatus?: InvoiceStatus;
    cancelledAt?: Date | null;
  },
) {
  const invoice = await tx.invoice.findUnique({
    where: { id: invoiceId },
    select: {
      id: true,
      total: true,
      status: true,
      cancelledAt: true,
    },
  });

  if (!invoice) {
    throw new Error("Invoice not found.");
  }

  const aggregate = await tx.invoicePayment.aggregate({
    where: { invoiceId },
    _sum: { amount: true },
  });

  const amountPaid = roundCurrency(Number(aggregate._sum.amount ?? 0));
  const total = roundCurrency(Number(invoice.total));
  const balanceDue = roundCurrency(Math.max(total - amountPaid, 0));
  const status = resolveInvoiceStatus({
    requestedStatus: input?.requestedStatus ?? invoice.status,
    amountPaid,
    total,
    cancelledAt: input?.cancelledAt ?? invoice.cancelledAt,
  });

  return tx.invoice.update({
    where: { id: invoiceId },
    data: {
      amountPaid: new Prisma.Decimal(amountPaid),
      balanceDue: new Prisma.Decimal(balanceDue),
      status,
      cancelledAt: status === "CANCELLED" ? (input?.cancelledAt ?? invoice.cancelledAt ?? new Date()) : null,
    },
    select: {
      id: true,
      invoiceNumber: true,
      status: true,
      total: true,
      amountPaid: true,
      balanceDue: true,
      cancelledAt: true,
    },
  });
}

async function ensureInvoiceNumberAvailable(invoiceNumber: string, excludeId?: string) {
  if (!invoiceNumber.trim()) {
    return;
  }

  const existing = await prisma.invoice.findFirst({
    where: {
      invoiceNumber,
      ...(excludeId ? { NOT: { id: excludeId } } : {}),
    },
    select: { id: true },
  });

  if (existing) {
    throw new Error("That invoice number is already in use.");
  }
}

export async function generateNextInvoiceNumber(issueDate?: Date) {
  const year = issueDate?.getFullYear() ?? new Date().getFullYear();
  const prefix = `INV-${year}-`;
  let sequence = (await prisma.invoice.count({ where: { invoiceNumber: { startsWith: prefix } } })) + 1;

  while (true) {
    const candidate = `${prefix}${String(sequence).padStart(4, "0")}`;
    const existing = await prisma.invoice.findUnique({
      where: { invoiceNumber: candidate },
      select: { id: true },
    });

    if (!existing) {
      return candidate;
    }

    sequence += 1;
  }
}

export async function getInvoices(input?: {
  query?: string;
  status?: InvoiceFilterStatus;
  paymentState?: InvoicePaymentStateFilter;
  dateFrom?: string;
  dateTo?: string;
  page?: number;
  pageSize?: number;
}) {
  const pageSize = input?.pageSize ?? DEFAULT_PAGE_SIZE;
  const page = Math.max(input?.page ?? 1, 1);
  const query = input?.query?.trim();
  const status = input?.status ?? "ALL";
  const paymentState = input?.paymentState ?? "ALL";
  const issueDateRange = getDateRange({ dateFrom: input?.dateFrom, dateTo: input?.dateTo });

  const paymentStateFilter: Prisma.InvoiceWhereInput =
    paymentState === "UNPAID"
      ? { amountPaid: { equals: 0 } }
      : paymentState === "PARTIALLY_PAID"
        ? { AND: [{ amountPaid: { gt: 0 } }, { balanceDue: { gt: 0 } }] }
        : paymentState === "PAID"
          ? { balanceDue: { lte: 0 } }
          : {};

  const where: Prisma.InvoiceWhereInput = {
    ...(status !== "ALL" ? { status } : {}),
    ...paymentStateFilter,
    ...(issueDateRange ? { issueDate: issueDateRange } : {}),
    ...(query
      ? {
          OR: [
            { invoiceNumber: { contains: query, mode: "insensitive" } },
            { billingName: { contains: query, mode: "insensitive" } },
            { billingCompany: { contains: query, mode: "insensitive" } },
            { billingEmail: { contains: query, mode: "insensitive" } },
            { referenceNumber: { contains: query, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const [totalCount, invoices] = await Promise.all([
    prisma.invoice.count({ where }),
    prisma.invoice.findMany({
      where,
      orderBy: [{ issueDate: "desc" }, { updatedAt: "desc" }],
      skip: (page - 1) * pageSize,
      take: pageSize,
      select: {
        id: true,
        invoiceNumber: true,
        status: true,
        issueDate: true,
        dueDate: true,
        currency: true,
        total: true,
        amountPaid: true,
        balanceDue: true,
        billingName: true,
        billingEmail: true,
        createdAt: true,
        updatedAt: true,
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    }),
  ]);

  return {
    invoices: invoices.map((invoice) => ({
      ...invoice,
      total: formatDecimal(invoice.total),
      amountPaid: formatDecimal(invoice.amountPaid),
      balanceDue: formatDecimal(invoice.balanceDue),
    })),
    totalCount,
    page,
    pageSize,
    totalPages: Math.max(Math.ceil(totalCount / pageSize), 1),
  } satisfies InvoiceListResult;
}

export async function getInvoiceById(id: string) {
  const invoice = await prisma.invoice.findUnique({
    where: { id },
    select: {
      id: true,
      clientId: true,
      invoiceNumber: true,
      status: true,
      issueDate: true,
      dueDate: true,
      currency: true,
      referenceNumber: true,
      subtotal: true,
      taxTotal: true,
      discountType: true,
      discountValue: true,
      shippingAmount: true,
      total: true,
      amountPaid: true,
      balanceDue: true,
      notes: true,
      terms: true,
      footerNote: true,
      paymentInstructions: true,
      billingName: true,
      billingCompany: true,
      billingEmail: true,
      billingPhone: true,
      billingAddress: true,
      billingTaxId: true,
      companyLogoUrl: true,
      createdAt: true,
      updatedAt: true,
      cancelledAt: true,
      createdBy: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      lineItems: {
        orderBy: { sortOrder: "asc" },
        select: {
          id: true,
          sortOrder: true,
          itemName: true,
          description: true,
          quantity: true,
          unitPrice: true,
          taxRate: true,
          itemDiscount: true,
          lineTotal: true,
        },
      },
      payments: {
        orderBy: [{ paymentDate: "desc" }, { createdAt: "desc" }],
        select: {
          id: true,
          paymentDate: true,
          amount: true,
          paymentMethod: true,
          transactionReference: true,
          notes: true,
          createdAt: true,
          updatedAt: true,
          recordedBy: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
      },
    },
  });

  if (!invoice) {
    return null;
  }

  return {
    ...invoice,
    subtotal: formatDecimal(invoice.subtotal),
    taxTotal: formatDecimal(invoice.taxTotal),
    discountValue: formatDecimal(invoice.discountValue),
    shippingAmount: formatDecimal(invoice.shippingAmount),
    total: formatDecimal(invoice.total),
    amountPaid: formatDecimal(invoice.amountPaid),
    balanceDue: formatDecimal(invoice.balanceDue),
    lineItems: invoice.lineItems.map((item) => ({
      ...item,
      quantity: formatDecimal(item.quantity),
      unitPrice: formatDecimal(item.unitPrice),
      taxRate: formatDecimal(item.taxRate),
      itemDiscount: formatDecimal(item.itemDiscount),
      lineTotal: formatDecimal(item.lineTotal),
    })),
    payments: invoice.payments.map((payment) => ({
      ...payment,
      amount: formatDecimal(payment.amount),
    })),
  } satisfies InvoiceDetailRecord;
}

export function getDefaultInvoiceFormValues(invoiceNumber: string): InvoiceFormValues {
  const today = new Date();
  const dueDate = new Date(today);
  dueDate.setDate(today.getDate() + 14);

  const defaultLineItems: InvoiceLineItemDraft[] = [
    {
      sortOrder: 0,
      itemName: "",
      description: "",
      quantity: "1.00",
      unitPrice: "0.00",
      taxRate: "0.00",
      itemDiscount: "0.00",
    },
  ];

  return {
    invoiceNumber,
    clientId: null,
    status: "DRAFT",
    issueDate: today.toISOString().slice(0, 10),
    dueDate: dueDate.toISOString().slice(0, 10),
    currency: "USD",
    referenceNumber: "",
    billingName: "",
    billingCompany: "",
    billingEmail: "",
    billingPhone: "",
    billingAddress: "",
    billingTaxId: "",
    companyLogoUrl: "",
    notes: "",
    terms: "",
    footerNote: "",
    paymentInstructions: "",
    discountType: "NONE",
    discountValue: "0.00",
    shippingAmount: "0.00",
    amountPaid: "0.00",
    lineItems: defaultLineItems,
  };
}

export function invoiceRecordToFormValues(invoice: InvoiceDetailRecord): InvoiceFormValues {
  return {
    id: invoice.id,
    clientId: invoice.clientId,
    invoiceNumber: invoice.invoiceNumber,
    status: invoice.status === "PAID" || invoice.status === "PARTIALLY_PAID" ? "SENT" : invoice.status,
    issueDate: invoice.issueDate.toISOString().slice(0, 10),
    dueDate: invoice.dueDate.toISOString().slice(0, 10),
    currency: invoice.currency,
    referenceNumber: invoice.referenceNumber ?? "",
    billingName: invoice.billingName,
    billingCompany: invoice.billingCompany ?? "",
    billingEmail: invoice.billingEmail,
    billingPhone: invoice.billingPhone ?? "",
    billingAddress: invoice.billingAddress,
    billingTaxId: invoice.billingTaxId ?? "",
    companyLogoUrl: invoice.companyLogoUrl ?? "",
    notes: invoice.notes ?? "",
    terms: invoice.terms ?? "",
    footerNote: invoice.footerNote ?? "",
    paymentInstructions: invoice.paymentInstructions ?? "",
    discountType: invoice.discountType,
    discountValue: invoice.discountValue,
    shippingAmount: invoice.shippingAmount,
    amountPaid: invoice.amountPaid,
    lineItems: invoice.lineItems.map((item, index) => ({
      id: item.id,
      sortOrder: item.sortOrder ?? index,
      itemName: item.itemName,
      description: item.description ?? "",
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      taxRate: item.taxRate,
      itemDiscount: item.itemDiscount,
    })),
  };
}

export function validateInvoiceInput(raw: {
  id?: string;
  clientId?: string;
  invoiceNumber?: string;
  status?: string;
  issueDate?: string;
  dueDate?: string;
  currency?: string;
  referenceNumber?: string;
  billingName?: string;
  billingCompany?: string;
  billingEmail?: string;
  billingPhone?: string;
  billingAddress?: string;
  billingTaxId?: string;
  companyLogoUrl?: string;
  notes?: string;
  terms?: string;
  footerNote?: string;
  paymentInstructions?: string;
  discountType?: string;
  discountValue?: string;
  shippingAmount?: string;
  lineItemsJson?: string;
}) {
  const errors: InvoiceActionErrors = {};
  const issueDate = parseDateString(raw.issueDate ?? "");
  const dueDate = parseDateString(raw.dueDate ?? "");
  const billingName = raw.billingName?.trim() ?? "";
  const billingEmail = raw.billingEmail?.trim() ?? "";
  const billingAddress = raw.billingAddress?.trim() ?? "";
  const invoiceNumber = raw.invoiceNumber?.trim() ?? "";
  const currency = normalizeCurrency(raw.currency ?? "USD");
  const lineItems = parseLineItemsJson(raw.lineItemsJson ?? "");
  const requestedStatus = parseInvoiceStatus(raw.status ?? "DRAFT");
  const status = requestedStatus === "PAID" || requestedStatus === "PARTIALLY_PAID" ? "SENT" : requestedStatus;
  const discountType = parseDiscountType(raw.discountType ?? "NONE");

  if (!billingName) {
    errors.billingName = "Billing name is required.";
  }

  if (!billingEmail) {
    errors.billingEmail = "Billing email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(billingEmail)) {
    errors.billingEmail = "Enter a valid billing email address.";
  }

  if (!billingAddress) {
    errors.billingAddress = "Billing address is required.";
  }

  if (!issueDate) {
    errors.issueDate = "Issue date is required.";
  }

  if (!dueDate) {
    errors.dueDate = "Due date is required.";
  } else if (issueDate && dueDate < issueDate) {
    errors.dueDate = "Due date must be on or after the issue date.";
  }

  if (!currency) {
    errors.currency = "Currency is required.";
  }

  if (!lineItems.length) {
    errors.lineItems = "At least one line item is required.";
  }

  lineItems.forEach((item, index) => {
    const quantity = Number(item.quantity);
    const unitPrice = Number(item.unitPrice);
    const taxRate = Number(item.taxRate || "0");
    const itemDiscount = Number(item.itemDiscount || "0");

    if (!item.itemName.trim()) {
      errors.lineItems = `Line item ${index + 1} needs a name.`;
    } else if (!Number.isFinite(quantity) || quantity <= 0) {
      errors.lineItems = `Line item ${index + 1} needs a positive quantity.`;
    } else if (!Number.isFinite(unitPrice) || unitPrice <= 0) {
      errors.lineItems = `Line item ${index + 1} needs a positive unit price.`;
    } else if (!Number.isFinite(taxRate) || taxRate < 0 || taxRate > 100) {
      errors.lineItems = `Line item ${index + 1} has an invalid tax rate.`;
    } else if (!Number.isFinite(itemDiscount) || itemDiscount < 0) {
      errors.lineItems = `Line item ${index + 1} has an invalid discount.`;
    }
  });

  const totals = calculateInvoiceTotals({
    lineItems,
    discountType,
    discountValue: raw.discountValue ?? "0",
    shippingAmount: raw.shippingAmount ?? "0",
    amountPaid: "0",
  });

  if (Object.keys(errors).length > 0 || !issueDate || !dueDate) {
    return { success: false as const, errors };
  }

  return {
    success: true as const,
    data: {
      id: raw.id?.trim() || undefined,
      clientId: raw.clientId?.trim() || null,
      invoiceNumber,
      status,
      issueDate: issueDate.toISOString(),
      dueDate: dueDate.toISOString(),
      currency,
      referenceNumber: raw.referenceNumber?.trim() ?? "",
      billingName,
      billingCompany: raw.billingCompany?.trim() ?? "",
      billingEmail,
      billingPhone: raw.billingPhone?.trim() ?? "",
      billingAddress,
      billingTaxId: raw.billingTaxId?.trim() ?? "",
      companyLogoUrl: raw.companyLogoUrl?.trim() ?? "",
      notes: raw.notes ?? "",
      terms: raw.terms ?? "",
      footerNote: raw.footerNote ?? "",
      paymentInstructions: raw.paymentInstructions ?? "",
      discountType,
      discountValue: formatMoneyInput(discountType === "PERCENTAGE" ? roundCurrency(Number(raw.discountValue ?? "0")) : totals.discountAmount),
      shippingAmount: formatMoneyInput(totals.shippingAmount),
      lineItems: totals.lineItems.map((item) => ({
        sortOrder: item.sortOrder,
        itemName: item.itemName,
        description: item.description ?? "",
        quantity: formatMoneyInput(item.quantity),
        unitPrice: formatMoneyInput(item.unitPrice),
        taxRate: formatMoneyInput(item.taxRate),
        itemDiscount: formatMoneyInput(item.itemDiscount),
      })),
    } satisfies ValidatedInvoiceInput,
  };
}

export function validateInvoicePaymentInput(raw: {
  paymentDate?: string;
  amount?: string;
  paymentMethod?: string;
  transactionReference?: string;
  notes?: string;
}) {
  const errors: InvoiceActionErrors = {};
  const paymentDate = parseDateString(raw.paymentDate ?? "");
  const amount = Number(raw.amount ?? "0");

  if (!paymentDate) {
    errors.paymentDate = "A valid payment date is required.";
  }

  if (!Number.isFinite(amount) || amount <= 0) {
    errors.paymentAmount = "Payment amount must be greater than zero.";
  }

  if (Object.keys(errors).length > 0 || !paymentDate) {
    return { success: false as const, errors };
  }

  return {
    success: true as const,
    data: {
      paymentDate,
      amount: roundCurrency(amount),
      paymentMethod: parseInvoicePaymentMethod(raw.paymentMethod ?? "OTHER"),
      transactionReference: normalizeOptionalString(raw.transactionReference),
      notes: normalizeOptionalString(raw.notes),
    },
  };
}

export async function createInvoice(input: ValidatedInvoiceInput & { createdById: string }) {
  const issueDate = parseDateString(input.issueDate)!;
  const dueDate = parseDateString(input.dueDate)!;
  const computedInvoiceNumber = input.invoiceNumber || (await generateNextInvoiceNumber(issueDate));
  await ensureInvoiceNumberAvailable(computedInvoiceNumber);
  const totals = calculateInvoiceTotals({
    lineItems: input.lineItems,
    discountType: input.discountType,
    discountValue: input.discountValue,
    shippingAmount: input.shippingAmount,
    amountPaid: 0,
  });
  const status = resolveInvoiceStatus({
    requestedStatus: input.status,
    amountPaid: 0,
    total: totals.total,
  });

  return prisma.invoice.create({
    data: {
      clientId: normalizeOptionalString(input.clientId),
      invoiceNumber: computedInvoiceNumber,
      status,
      issueDate,
      dueDate,
      currency: input.currency,
      referenceNumber: normalizeOptionalString(input.referenceNumber),
      subtotal: new Prisma.Decimal(totals.subtotal),
      taxTotal: new Prisma.Decimal(totals.taxTotal),
      discountType: input.discountType,
      discountValue:
        input.discountType === "PERCENTAGE"
          ? new Prisma.Decimal(roundCurrency(Number(input.discountValue)))
          : new Prisma.Decimal(totals.discountAmount),
      shippingAmount: new Prisma.Decimal(totals.shippingAmount),
      total: new Prisma.Decimal(totals.total),
      amountPaid: new Prisma.Decimal(0),
      balanceDue: new Prisma.Decimal(totals.total),
      notes: normalizeOptionalString(input.notes),
      terms: normalizeOptionalString(input.terms),
      footerNote: normalizeOptionalString(input.footerNote),
      paymentInstructions: normalizeOptionalString(input.paymentInstructions),
      billingName: input.billingName,
      billingCompany: normalizeOptionalString(input.billingCompany),
      billingEmail: input.billingEmail,
      billingPhone: normalizeOptionalString(input.billingPhone),
      billingAddress: input.billingAddress,
      billingTaxId: normalizeOptionalString(input.billingTaxId),
      companyLogoUrl: normalizeOptionalString(input.companyLogoUrl),
      createdById: input.createdById,
      cancelledAt: status === "CANCELLED" ? new Date() : null,
      lineItems: {
        create: totals.lineItems.map((item) => ({
          sortOrder: item.sortOrder,
          itemName: item.itemName,
          description: item.description,
          quantity: new Prisma.Decimal(item.quantity),
          unitPrice: new Prisma.Decimal(item.unitPrice),
          taxRate: new Prisma.Decimal(item.taxRate),
          itemDiscount: new Prisma.Decimal(item.itemDiscount),
          lineTotal: new Prisma.Decimal(item.lineTotal),
        })),
      },
    },
    select: {
      id: true,
      invoiceNumber: true,
    },
  });
}

export async function updateInvoice(input: ValidatedInvoiceInput & { id: string }) {
  const existing = await prisma.invoice.findUnique({
    where: { id: input.id },
    select: { id: true, status: true },
  });

  if (!existing) {
    throw new Error("Invoice not found.");
  }

  if (existing.status === "CANCELLED") {
    throw new Error("Cancelled invoices are locked in Part 2. Duplicate the invoice if you need a new billing cycle.");
  }

  const issueDate = parseDateString(input.issueDate)!;
  const dueDate = parseDateString(input.dueDate)!;
  const computedInvoiceNumber = input.invoiceNumber || (await generateNextInvoiceNumber(issueDate));
  await ensureInvoiceNumberAvailable(computedInvoiceNumber, input.id);
  const amountPaid = await getInvoicePaymentAggregate(input.id);
  const totals = calculateInvoiceTotals({
    lineItems: input.lineItems,
    discountType: input.discountType,
    discountValue: input.discountValue,
    shippingAmount: input.shippingAmount,
    amountPaid,
  });
  if (totals.amountPaid > totals.total) {
    throw new Error("This invoice already has recorded payments that exceed the updated total. Adjust payments before reducing the invoice total.");
  }
  const status = resolveInvoiceStatus({
    requestedStatus: input.status,
    amountPaid: totals.amountPaid,
    total: totals.total,
  });

  return prisma.invoice.update({
    where: { id: input.id },
    data: {
      clientId: normalizeOptionalString(input.clientId),
      invoiceNumber: computedInvoiceNumber,
      status,
      issueDate,
      dueDate,
      currency: input.currency,
      referenceNumber: normalizeOptionalString(input.referenceNumber),
      subtotal: new Prisma.Decimal(totals.subtotal),
      taxTotal: new Prisma.Decimal(totals.taxTotal),
      discountType: input.discountType,
      discountValue:
        input.discountType === "PERCENTAGE"
          ? new Prisma.Decimal(roundCurrency(Number(input.discountValue)))
          : new Prisma.Decimal(totals.discountAmount),
      shippingAmount: new Prisma.Decimal(totals.shippingAmount),
      total: new Prisma.Decimal(totals.total),
      amountPaid: new Prisma.Decimal(totals.amountPaid),
      balanceDue: new Prisma.Decimal(totals.balanceDue),
      notes: normalizeOptionalString(input.notes),
      terms: normalizeOptionalString(input.terms),
      footerNote: normalizeOptionalString(input.footerNote),
      paymentInstructions: normalizeOptionalString(input.paymentInstructions),
      billingName: input.billingName,
      billingCompany: normalizeOptionalString(input.billingCompany),
      billingEmail: input.billingEmail,
      billingPhone: normalizeOptionalString(input.billingPhone),
      billingAddress: input.billingAddress,
      billingTaxId: normalizeOptionalString(input.billingTaxId),
      companyLogoUrl: normalizeOptionalString(input.companyLogoUrl),
      cancelledAt: null,
      lineItems: {
        deleteMany: {},
        create: totals.lineItems.map((item) => ({
          sortOrder: item.sortOrder,
          itemName: item.itemName,
          description: item.description,
          quantity: new Prisma.Decimal(item.quantity),
          unitPrice: new Prisma.Decimal(item.unitPrice),
          taxRate: new Prisma.Decimal(item.taxRate),
          itemDiscount: new Prisma.Decimal(item.itemDiscount),
          lineTotal: new Prisma.Decimal(item.lineTotal),
        })),
      },
    },
    select: {
      id: true,
      invoiceNumber: true,
    },
  });
}

export async function recordInvoicePayment(input: {
  invoiceId: string;
  recordedById: string;
  paymentDate: Date;
  amount: number;
  paymentMethod: InvoicePaymentMethod;
  transactionReference?: string | null;
  notes?: string | null;
}) {
  return prisma.$transaction(async (tx) => {
    const invoice = await tx.invoice.findUnique({
      where: { id: input.invoiceId },
      select: {
        id: true,
        status: true,
        balanceDue: true,
        cancelledAt: true,
      },
    });

    if (!invoice) {
      throw new Error("Invoice not found.");
    }

    if (invoice.status === "CANCELLED" || invoice.cancelledAt) {
      throw new Error("Cancelled invoices cannot accept new payments.");
    }

    const balanceDue = roundCurrency(Number(invoice.balanceDue));

    if (input.amount <= 0) {
      throw new Error("Payment amount must be greater than zero.");
    }

    if (input.amount > balanceDue) {
      throw new Error("Payment amount cannot exceed the remaining balance due.");
    }

    await tx.invoicePayment.create({
      data: {
        invoiceId: input.invoiceId,
        paymentDate: input.paymentDate,
        amount: new Prisma.Decimal(input.amount),
        paymentMethod: input.paymentMethod,
        transactionReference: normalizeOptionalString(input.transactionReference),
        notes: normalizeOptionalString(input.notes),
        recordedById: input.recordedById,
      },
    });

    return recalculateInvoicePaymentState(tx, input.invoiceId);
  });
}

export async function markInvoiceSent(invoiceId: string) {
  const invoice = await prisma.invoice.findUnique({
    where: { id: invoiceId },
    select: {
      id: true,
      status: true,
      cancelledAt: true,
      amountPaid: true,
    },
  });

  if (!invoice) {
    throw new Error("Invoice not found.");
  }

  if (invoice.status === "CANCELLED" || invoice.cancelledAt) {
    throw new Error("Cancelled invoices cannot be marked as sent.");
  }

  if (Number(invoice.amountPaid) > 0) {
    throw new Error("Invoices with recorded payments already use automatic payment statuses.");
  }

  return prisma.invoice.update({
    where: { id: invoiceId },
    data: { status: "SENT" },
    select: { id: true, invoiceNumber: true },
  });
}

export async function markInvoicePaid(input: { invoiceId: string; recordedById: string }) {
  const invoice = await prisma.invoice.findUnique({
    where: { id: input.invoiceId },
    select: {
      id: true,
      status: true,
      cancelledAt: true,
      balanceDue: true,
    },
  });

  if (!invoice) {
    throw new Error("Invoice not found.");
  }

  if (invoice.status === "CANCELLED" || invoice.cancelledAt) {
    throw new Error("Cancelled invoices cannot be marked as paid.");
  }

  const balanceDue = roundCurrency(Number(invoice.balanceDue));

  if (balanceDue <= 0) {
    throw new Error("This invoice is already fully paid.");
  }

  return recordInvoicePayment({
    invoiceId: input.invoiceId,
    recordedById: input.recordedById,
    paymentDate: new Date(),
    amount: balanceDue,
    paymentMethod: "OTHER",
    notes: "Marked as paid from the admin dashboard.",
    transactionReference: null,
  });
}

export async function cancelInvoice(invoiceId: string) {
  return prisma.$transaction(async (tx) => {
    const invoice = await tx.invoice.findUnique({
      where: { id: invoiceId },
      select: {
        id: true,
        status: true,
        cancelledAt: true,
      },
    });

    if (!invoice) {
      throw new Error("Invoice not found.");
    }

    if (invoice.status === "CANCELLED" || invoice.cancelledAt) {
      throw new Error("This invoice is already cancelled.");
    }

    return recalculateInvoicePaymentState(tx, invoiceId, {
      requestedStatus: "CANCELLED",
      cancelledAt: new Date(),
    });
  });
}

export async function duplicateInvoice(input: { invoiceId: string; createdById: string }) {
  const invoice = await prisma.invoice.findUnique({
    where: { id: input.invoiceId },
    select: {
      id: true,
      clientId: true,
      issueDate: true,
      dueDate: true,
      currency: true,
      referenceNumber: true,
      discountType: true,
      discountValue: true,
      shippingAmount: true,
      notes: true,
      terms: true,
      footerNote: true,
      paymentInstructions: true,
      billingName: true,
      billingCompany: true,
      billingEmail: true,
      billingPhone: true,
      billingAddress: true,
      billingTaxId: true,
      companyLogoUrl: true,
      lineItems: {
        orderBy: { sortOrder: "asc" },
        select: {
          sortOrder: true,
          itemName: true,
          description: true,
          quantity: true,
          unitPrice: true,
          taxRate: true,
          itemDiscount: true,
        },
      },
    },
  });

  if (!invoice) {
    throw new Error("Invoice not found.");
  }

  const today = new Date();
  const originalIssue = new Date(invoice.issueDate);
  const originalDue = new Date(invoice.dueDate);
  const dueOffsetMs = Math.max(originalDue.getTime() - originalIssue.getTime(), 0);
  const nextDue = new Date(today.getTime() + dueOffsetMs);
  const invoiceNumber = await generateNextInvoiceNumber(today);

  const lineItems: InvoiceLineItemDraft[] = invoice.lineItems.map((item, index) => ({
    sortOrder: index,
    itemName: item.itemName,
    description: item.description ?? "",
    quantity: formatDecimal(item.quantity),
    unitPrice: formatDecimal(item.unitPrice),
    taxRate: formatDecimal(item.taxRate),
    itemDiscount: formatDecimal(item.itemDiscount),
  }));

  return createInvoice({
    createdById: input.createdById,
    clientId: invoice.clientId,
    invoiceNumber,
    status: "DRAFT",
    issueDate: today.toISOString(),
    dueDate: nextDue.toISOString(),
    currency: invoice.currency,
    referenceNumber: invoice.referenceNumber ?? "",
    billingName: invoice.billingName,
    billingCompany: invoice.billingCompany ?? "",
    billingEmail: invoice.billingEmail,
    billingPhone: invoice.billingPhone ?? "",
    billingAddress: invoice.billingAddress,
    billingTaxId: invoice.billingTaxId ?? "",
    companyLogoUrl: invoice.companyLogoUrl ?? "",
    notes: invoice.notes ?? "",
    terms: invoice.terms ?? "",
    footerNote: invoice.footerNote ?? "",
    paymentInstructions: invoice.paymentInstructions ?? "",
    discountType: invoice.discountType,
    discountValue: formatDecimal(invoice.discountValue),
    shippingAmount: formatDecimal(invoice.shippingAmount),
    lineItems,
  });
}

export async function deleteInvoiceById(id: string) {
  const existing = await prisma.invoice.findUnique({
    where: { id },
    select: { id: true },
  });

  if (!existing) {
    return { success: false as const, notFound: true as const };
  }

  await prisma.invoice.delete({
    where: { id },
  });

  return { success: true as const, notFound: false as const };
}
