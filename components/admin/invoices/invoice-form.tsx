"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import type { InvoiceDiscountType, InvoiceStatus } from "@prisma/client";
import { Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useFormStatus } from "react-dom";

import { saveInvoiceAction, type InvoiceActionState } from "@/app/admin/invoices/actions";
import { DeleteInvoiceButton } from "@/components/admin/invoices/delete-invoice-button";
import { InvoiceSummaryCard } from "@/components/admin/invoices/invoice-summary-card";
import { AdminPageHeader } from "@/components/admin/layout/admin-page-header";
import { calculateInvoiceTotals, formatMoneyInput } from "@/lib/invoice-calculations";
import type { InvoiceFormValues, InvoiceLineItemDraft } from "@/types/invoice";

type InvoiceFormProps = {
  mode: "new" | "edit";
  title: string;
  description: string;
  values: InvoiceFormValues;
};

const initialState: InvoiceActionState = {
  success: false,
  message: "",
};

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center rounded-full bg-slate-950 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Saving..." : label}
    </button>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: Readonly<{
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}>) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
        {label}
      </label>
      {children}
    </div>
  );
}

function emptyLineItem(sortOrder: number): InvoiceLineItemDraft {
  return {
    sortOrder,
    itemName: "",
    description: "",
    quantity: "1.00",
    unitPrice: "0.00",
    taxRate: "0.00",
    itemDiscount: "0.00",
  };
}

function moneyLabel(value: string, currency: string) {
  const amount = Number(value);

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(amount) ? amount : 0);
}

export function InvoiceForm({ mode, title, description, values }: InvoiceFormProps) {
  const router = useRouter();
  const [state, formAction] = useActionState(saveInvoiceAction, initialState);

  const [invoiceNumber, setInvoiceNumber] = useState(values.invoiceNumber);
  const [status, setStatus] = useState<InvoiceStatus>(values.status);
  const [issueDate, setIssueDate] = useState(values.issueDate);
  const [dueDate, setDueDate] = useState(values.dueDate);
  const [currency, setCurrency] = useState(values.currency);
  const [referenceNumber, setReferenceNumber] = useState(values.referenceNumber);
  const [billingName, setBillingName] = useState(values.billingName);
  const [billingCompany, setBillingCompany] = useState(values.billingCompany);
  const [billingEmail, setBillingEmail] = useState(values.billingEmail);
  const [billingPhone, setBillingPhone] = useState(values.billingPhone);
  const [billingAddress, setBillingAddress] = useState(values.billingAddress);
  const [billingTaxId, setBillingTaxId] = useState(values.billingTaxId);
  const [companyLogoUrl, setCompanyLogoUrl] = useState(values.companyLogoUrl);
  const [discountType, setDiscountType] = useState<InvoiceDiscountType>(values.discountType);
  const [discountValue, setDiscountValue] = useState(values.discountValue);
  const [shippingAmount, setShippingAmount] = useState(values.shippingAmount);
  const [notes, setNotes] = useState(values.notes);
  const [terms, setTerms] = useState(values.terms);
  const [footerNote, setFooterNote] = useState(values.footerNote);
  const [paymentInstructions, setPaymentInstructions] = useState(values.paymentInstructions);
  const [lineItems, setLineItems] = useState<InvoiceLineItemDraft[]>(values.lineItems);

  useEffect(() => {
    if (state.success && state.invoiceId && mode === "new") {
      router.replace(`/admin/invoices/${state.invoiceId}/edit`);
      router.refresh();
      return;
    }

    if (state.success) {
      router.refresh();
    }
  }, [mode, router, state.invoiceId, state.success]);

  const totals = useMemo(
    () =>
      calculateInvoiceTotals({
        lineItems,
        discountType,
        discountValue,
        shippingAmount,
        amountPaid: values.amountPaid,
      }),
    [discountType, discountValue, lineItems, shippingAmount, values.amountPaid],
  );

  const lineItemsJson = useMemo(() => JSON.stringify(lineItems), [lineItems]);

  const summaryValues = useMemo(
    () => ({
      subtotal: moneyLabel(formatMoneyInput(totals.subtotal), currency),
      taxTotal: moneyLabel(formatMoneyInput(totals.taxTotal), currency),
      discountLabel:
        discountType === "PERCENTAGE"
          ? `${Number(discountValue || 0).toFixed(2)}%`
          : moneyLabel(formatMoneyInput(totals.discountAmount), currency),
      shippingAmount: moneyLabel(formatMoneyInput(totals.shippingAmount), currency),
      total: moneyLabel(formatMoneyInput(totals.total), currency),
      amountPaid: moneyLabel(formatMoneyInput(totals.amountPaid), currency),
      balanceDue: moneyLabel(formatMoneyInput(totals.balanceDue), currency),
    }),
    [currency, discountType, discountValue, totals],
  );

  function updateLineItem(index: number, patch: Partial<InvoiceLineItemDraft>) {
    setLineItems((current) =>
      current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...patch } : item)),
    );
  }

  function addLineItem() {
    setLineItems((current) => [...current, emptyLineItem(current.length)]);
  }

  function removeLineItem(index: number) {
    setLineItems((current) => {
      if (current.length === 1) {
        return current;
      }

      return current.filter((_, itemIndex) => itemIndex !== index).map((item, itemIndex) => ({
        ...item,
        sortOrder: itemIndex,
      }));
    });
  }

  return (
    <div>
      <AdminPageHeader eyebrow="Invoices" title={title} description={description} />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        {mode === "edit" && values.id ? (
          <DeleteInvoiceButton
            invoiceId={values.id}
            invoiceNumber={invoiceNumber || values.invoiceNumber}
            redirectTo="/admin/invoices"
            variant="danger"
          />
        ) : null}
      </div>

      <form action={formAction}>
        <input type="hidden" name="id" value={values.id ?? ""} />
        <input type="hidden" name="clientId" value={values.clientId ?? ""} />
        <input type="hidden" name="lineItemsJson" value={lineItemsJson} />

        <div className="mb-4 flex flex-wrap items-center gap-3">
          <SubmitButton label={mode === "new" ? "Create Invoice" : "Save Invoice"} />
          {state.message ? <p className={`text-sm ${state.success ? "text-emerald-700" : "text-rose-600"}`}>{state.message}</p> : null}
          {state.errors?.form ? <p className="text-sm text-rose-600">{state.errors.form}</p> : null}
        </div>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-6">
            <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
              <h2 className="text-lg font-semibold tracking-tight text-slate-950">Client Information</h2>
              <div className="mt-6 grid gap-6 lg:grid-cols-2">
                <Field label="Billing Name" htmlFor="invoice-billing-name">
                  <input id="invoice-billing-name" name="billingName" value={billingName} onChange={(e) => setBillingName(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none" />
                  {state.errors?.billingName ? <p className="mt-2 text-sm text-rose-600">{state.errors.billingName}</p> : null}
                </Field>
                <Field label="Company Name" htmlFor="invoice-billing-company">
                  <input id="invoice-billing-company" name="billingCompany" value={billingCompany} onChange={(e) => setBillingCompany(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none" />
                </Field>
                <Field label="Billing Email" htmlFor="invoice-billing-email">
                  <input id="invoice-billing-email" name="billingEmail" type="email" value={billingEmail} onChange={(e) => setBillingEmail(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none" />
                  {state.errors?.billingEmail ? <p className="mt-2 text-sm text-rose-600">{state.errors.billingEmail}</p> : null}
                </Field>
                <Field label="Phone" htmlFor="invoice-billing-phone">
                  <input id="invoice-billing-phone" name="billingPhone" value={billingPhone} onChange={(e) => setBillingPhone(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none" />
                </Field>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_220px]">
                <Field label="Billing Address" htmlFor="invoice-billing-address">
                  <textarea id="invoice-billing-address" name="billingAddress" rows={4} value={billingAddress} onChange={(e) => setBillingAddress(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none" />
                  {state.errors?.billingAddress ? <p className="mt-2 text-sm text-rose-600">{state.errors.billingAddress}</p> : null}
                </Field>
                <Field label="Tax ID / VAT ID" htmlFor="invoice-billing-tax-id">
                  <input id="invoice-billing-tax-id" name="billingTaxId" value={billingTaxId} onChange={(e) => setBillingTaxId(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none" />
                </Field>
              </div>
            </section>

            <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
              <h2 className="text-lg font-semibold tracking-tight text-slate-950">Invoice Details</h2>
              <div className="mt-6 grid gap-6 lg:grid-cols-2">
                <Field label="Invoice Number" htmlFor="invoice-number">
                  <input id="invoice-number" name="invoiceNumber" value={invoiceNumber} onChange={(e) => setInvoiceNumber(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none" />
                  {state.errors?.invoiceNumber ? <p className="mt-2 text-sm text-rose-600">{state.errors.invoiceNumber}</p> : null}
                </Field>
                <Field label="Status" htmlFor="invoice-status">
                  <select id="invoice-status" name="status" value={status} onChange={(e) => setStatus(e.target.value as InvoiceStatus)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none">
                    <option value="DRAFT">Draft</option>
                    <option value="SENT">Sent</option>
                    <option value="CANCELLED">Cancelled</option>
                  </select>
                </Field>
                <Field label="Issue Date" htmlFor="invoice-issue-date">
                  <input id="invoice-issue-date" name="issueDate" type="date" value={issueDate} onChange={(e) => setIssueDate(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none" />
                  {state.errors?.issueDate ? <p className="mt-2 text-sm text-rose-600">{state.errors.issueDate}</p> : null}
                </Field>
                <Field label="Due Date" htmlFor="invoice-due-date">
                  <input id="invoice-due-date" name="dueDate" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none" />
                  {state.errors?.dueDate ? <p className="mt-2 text-sm text-rose-600">{state.errors.dueDate}</p> : null}
                </Field>
                <Field label="Currency" htmlFor="invoice-currency">
                  <input id="invoice-currency" name="currency" value={currency} onChange={(e) => setCurrency(e.target.value.toUpperCase())} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm uppercase text-slate-700 outline-none" />
                  {state.errors?.currency ? <p className="mt-2 text-sm text-rose-600">{state.errors.currency}</p> : null}
                </Field>
                <Field label="Reference / PO Number" htmlFor="invoice-reference-number">
                  <input id="invoice-reference-number" name="referenceNumber" value={referenceNumber} onChange={(e) => setReferenceNumber(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none" />
                </Field>
              </div>
            </section>

            <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold tracking-tight text-slate-950">Line Items</h2>
                  <p className="mt-2 text-sm leading-7 text-slate-500">Add billable rows and keep totals recalculating live while you edit.</p>
                </div>
                <button type="button" onClick={addLineItem} className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950">
                  <Plus className="h-4 w-4" />
                  Add Item
                </button>
              </div>

              {state.errors?.lineItems ? <p className="mt-4 text-sm text-rose-600">{state.errors.lineItems}</p> : null}

              <div className="mt-6 space-y-4">
                {lineItems.map((item, index) => {
                  const preview = calculateInvoiceTotals({
                    lineItems: [item],
                    discountType: "NONE",
                    discountValue: "0",
                    shippingAmount: "0",
                    amountPaid: "0",
                  });

                  return (
                    <div key={`${item.id ?? "new"}-${index}`} className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
                      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_120px_140px_120px_140px_150px_auto]">
                        <div>
                          <label className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">Item Name</label>
                          <input value={item.itemName} onChange={(e) => updateLineItem(index, { itemName: e.target.value })} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none" />
                        </div>
                        <div>
                          <label className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">Quantity</label>
                          <input value={item.quantity} onChange={(e) => updateLineItem(index, { quantity: e.target.value })} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none" />
                        </div>
                        <div>
                          <label className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">Unit Price</label>
                          <input value={item.unitPrice} onChange={(e) => updateLineItem(index, { unitPrice: e.target.value })} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none" />
                        </div>
                        <div>
                          <label className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">Tax %</label>
                          <input value={item.taxRate} onChange={(e) => updateLineItem(index, { taxRate: e.target.value })} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none" />
                        </div>
                        <div>
                          <label className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">Discount</label>
                          <input value={item.itemDiscount} onChange={(e) => updateLineItem(index, { itemDiscount: e.target.value })} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none" />
                        </div>
                        <div>
                          <label className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">Line Total</label>
                          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-950">
                            {moneyLabel(formatMoneyInput(preview.lineItems[0]?.lineTotal ?? 0), currency)}
                          </div>
                        </div>
                        <div className="flex items-end justify-end">
                          <button type="button" onClick={() => removeLineItem(index)} disabled={lineItems.length === 1} className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-300 bg-white text-slate-500 transition hover:border-rose-300 hover:text-rose-700 disabled:cursor-not-allowed disabled:opacity-50">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-4">
                        <label className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">Description</label>
                        <textarea rows={3} value={item.description} onChange={(e) => updateLineItem(index, { description: e.target.value })} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
              <h2 className="text-lg font-semibold tracking-tight text-slate-950">Additional Content</h2>
              <div className="mt-6 grid gap-6 lg:grid-cols-2">
                <Field label="Notes" htmlFor="invoice-notes">
                  <textarea id="invoice-notes" name="notes" rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none" />
                </Field>
                <Field label="Terms and Conditions" htmlFor="invoice-terms">
                  <textarea id="invoice-terms" name="terms" rows={4} value={terms} onChange={(e) => setTerms(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none" />
                </Field>
                <Field label="Footer Note" htmlFor="invoice-footer-note">
                  <textarea id="invoice-footer-note" name="footerNote" rows={4} value={footerNote} onChange={(e) => setFooterNote(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none" />
                </Field>
                <Field label="Payment Instructions" htmlFor="invoice-payment-instructions">
                  <textarea id="invoice-payment-instructions" name="paymentInstructions" rows={4} value={paymentInstructions} onChange={(e) => setPaymentInstructions(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none" />
                </Field>
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold tracking-tight text-slate-950">Invoice Summary</h2>
              <div className="mt-5 space-y-5">
                <Field label="Discount Type" htmlFor="invoice-discount-type">
                  <select id="invoice-discount-type" name="discountType" value={discountType} onChange={(e) => setDiscountType(e.target.value as InvoiceDiscountType)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none">
                    <option value="NONE">None</option>
                    <option value="FLAT">Flat</option>
                    <option value="PERCENTAGE">Percentage</option>
                  </select>
                </Field>
                <Field label={discountType === "PERCENTAGE" ? "Discount %" : "Discount Value"} htmlFor="invoice-discount-value">
                  <input id="invoice-discount-value" name="discountValue" value={discountValue} onChange={(e) => setDiscountValue(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none" />
                </Field>
                <Field label="Shipping / Extra Fees" htmlFor="invoice-shipping-amount">
                  <input id="invoice-shipping-amount" name="shippingAmount" value={shippingAmount} onChange={(e) => setShippingAmount(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none" />
                </Field>
                <Field label="Company Logo URL" htmlFor="invoice-company-logo-url">
                  <input id="invoice-company-logo-url" name="companyLogoUrl" value={companyLogoUrl} onChange={(e) => setCompanyLogoUrl(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none" />
                </Field>

                <div className="rounded-[24px] border border-dashed border-slate-300 bg-slate-50 px-4 py-4">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">Recorded Payments</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    Amount paid is tracked from recorded payments. Use the invoice preview page to add payments, mark invoices as paid, and review payment history.
                  </p>
                </div>

                <InvoiceSummaryCard
                  currency={currency}
                  subtotal={summaryValues.subtotal}
                  taxTotal={summaryValues.taxTotal}
                  discountLabel={summaryValues.discountLabel}
                  shippingAmount={summaryValues.shippingAmount}
                  total={summaryValues.total}
                  amountPaid={summaryValues.amountPaid}
                  balanceDue={summaryValues.balanceDue}
                />
              </div>
            </section>
          </div>
        </div>
      </form>
    </div>
  );
}
