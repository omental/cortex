import type { Route } from "next";
import Link from "next/link";

import { DeleteInvoiceButton } from "@/components/admin/invoices/delete-invoice-button";
import { InvoiceMutationButton } from "@/components/admin/invoices/invoice-mutation-button";
import { PrintInvoiceButton } from "@/components/admin/invoices/print-invoice-button";
import { RecordPaymentButton } from "@/components/admin/invoices/record-payment-button";
import { InvoiceStatusBadge } from "@/components/admin/invoices/invoice-status-badge";
import { AdminPageHeader } from "@/components/admin/layout/admin-page-header";
import { formatAdminDate, formatAdminDateTime } from "@/lib/format";
import { getInvoicePaymentMethodLabel, type InvoiceDetailRecord } from "@/lib/invoices";
import type { SiteSettingsRecord } from "@/lib/site-settings";

function formatCurrency(value: string, currency: string) {
  const amount = Number(value);

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(amount) ? amount : 0);
}

function hasContent(value: string | null | undefined) {
  return Boolean(value?.trim());
}

export function InvoiceDetail({
  invoice,
  siteSettings,
}: {
  invoice: InvoiceDetailRecord;
  siteSettings: SiteSettingsRecord | null;
}) {
  const brandLogo = invoice.companyLogoUrl || siteSettings?.logo || null;
  const senderName = siteSettings?.siteName?.trim();
  const senderContact = invoice.createdBy.name?.trim() || invoice.createdBy.email;
  const companyDetails = [senderName, senderContact].filter(Boolean);
  const billingDetails = [
    invoice.billingName,
    invoice.billingCompany,
    invoice.billingEmail,
    invoice.billingPhone,
    invoice.billingAddress,
    invoice.billingTaxId ? `Tax ID: ${invoice.billingTaxId}` : null,
  ].filter(Boolean);
  const invoiceStatusRows = [
    ["Total", formatCurrency(invoice.total, invoice.currency)],
    ["Amount Paid", formatCurrency(invoice.amountPaid, invoice.currency)],
    ["Balance Due", formatCurrency(invoice.balanceDue, invoice.currency)],
  ] as const;
  const supplementalSections = [
    hasContent(invoice.paymentInstructions)
      ? { label: "Payment Instructions", content: invoice.paymentInstructions!.trim() }
      : null,
    hasContent(invoice.notes) ? { label: "Notes", content: invoice.notes!.trim() } : null,
    hasContent(invoice.terms) ? { label: "Terms", content: invoice.terms!.trim() } : null,
    hasContent(invoice.footerNote) ? { label: "Footer Note", content: invoice.footerNote!.trim() } : null,
  ].filter(Boolean) as { label: string; content: string }[];

  return (
    <div className="invoice-print-surface">
      <AdminPageHeader
        eyebrow="Invoices"
        title={invoice.invoiceNumber}
        description="Review billing details, payment history, totals, and document-ready invoice content from a polished preview surface."
        actions={[{ label: "Edit Invoice", href: `/admin/invoices/${invoice.id}/edit` as Route }]}
      />

      <div className="admin-print-hidden mb-4 flex flex-wrap items-center gap-3">
        <Link
          href="/admin/invoices"
          className="inline-flex rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
        >
          Back to invoices
        </Link>
        <Link
          href={`/admin/invoices/${invoice.id}/pdf`}
          className="inline-flex rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
        >
          Download PDF
        </Link>
        <PrintInvoiceButton />
        <InvoiceMutationButton invoiceId={invoice.id} intent="duplicate" label="Duplicate" redirectOnDuplicate />
        <InvoiceMutationButton invoiceId={invoice.id} intent="mark_sent" label="Mark as Sent" />
        <InvoiceMutationButton invoiceId={invoice.id} intent="mark_paid" label="Mark as Paid" />
        <RecordPaymentButton
          invoiceId={invoice.id}
          currency={invoice.currency}
          remainingBalance={invoice.balanceDue}
          disabled={invoice.status === "CANCELLED" || Number(invoice.balanceDue) <= 0}
          disabledReason={
            invoice.status === "CANCELLED"
              ? "Cancelled invoices cannot accept payments."
              : Number(invoice.balanceDue) <= 0
                ? "This invoice is already fully paid."
                : undefined
          }
        />
        <InvoiceMutationButton
          invoiceId={invoice.id}
          intent="cancel"
          label="Cancel"
          variant="danger"
          confirmMessage={`Cancel invoice "${invoice.invoiceNumber}"? Payments remain in history, but the invoice will stop accepting new payments.`}
        />
        <DeleteInvoiceButton
          invoiceId={invoice.id}
          invoiceNumber={invoice.invoiceNumber}
          redirectTo="/admin/invoices"
          variant="danger"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
          <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 lg:flex-row lg:items-start lg:justify-between">
            <div>
              {brandLogo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={brandLogo} alt="Company logo" className="h-14 w-auto rounded-xl object-contain" />
              ) : (
                <div className="inline-flex rounded-2xl border border-dashed border-slate-300 px-4 py-3 text-sm text-slate-500">
                  Company branding
                </div>
              )}
            </div>

            <div className="space-y-3 rounded-[24px] border border-slate-200 bg-slate-50 p-5">
              <InvoiceStatusBadge status={invoice.status} />
              <dl className="space-y-3 text-sm text-slate-600">
                <div className="flex items-center justify-between gap-4">
                  <dt>Issue Date</dt>
                  <dd className="font-medium text-slate-950">{formatAdminDate(invoice.issueDate)}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt>Due Date</dt>
                  <dd className="font-medium text-slate-950">{formatAdminDate(invoice.dueDate)}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt>Reference</dt>
                  <dd className="font-medium text-slate-950">{invoice.referenceNumber || "-"}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt>Created By</dt>
                  <dd className="font-medium text-slate-950">{invoice.createdBy.name || invoice.createdBy.email}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt>Updated</dt>
                  <dd className="font-medium text-slate-950">{formatAdminDateTime(invoice.updatedAt)}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            <section className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">Your Company Details</p>
              <div className="mt-4 space-y-2 text-sm leading-7 text-slate-700">
                {companyDetails.map((line, index) => (
                  <p key={`company-${index}`} className={index === 0 ? "font-medium text-slate-950" : undefined}>
                    {line}
                  </p>
                ))}
              </div>
            </section>

            <section className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">Billing Details</p>
              <div className="mt-4 space-y-2 text-sm leading-7 text-slate-700">
                {billingDetails.map((line, index) => (
                  <p key={`billing-${index}`} className={index === 0 ? "font-medium text-slate-950" : undefined}>
                    {line}
                  </p>
                ))}
              </div>
            </section>

            <section className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">Invoice Status</p>
              <div className="mt-4 space-y-3 text-sm text-slate-600">
                {invoiceStatusRows.map((row, index) => (
                  <div
                    key={`status-${row[0]}`}
                    className={index === invoiceStatusRows.length - 1 ? "flex items-center justify-between gap-4 border-t border-slate-200 pt-3" : "flex items-center justify-between gap-4"}
                  >
                    <span>{row[0]}</span>
                    <span className={index === 0 || index === invoiceStatusRows.length - 1 ? "font-semibold text-slate-950" : "font-medium text-slate-950"}>
                      {row[1]}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="mt-6 overflow-hidden rounded-[24px] border border-slate-200">
            <table className="min-w-full border-separate border-spacing-0 text-sm">
              <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                <tr>
                  <th className="px-4 py-4">Item</th>
                  <th className="px-4 py-4">Description</th>
                  <th className="px-4 py-4">Qty</th>
                  <th className="px-4 py-4">Unit Price</th>
                  <th className="px-4 py-4">Tax %</th>
                  <th className="px-4 py-4">Discount</th>
                  <th className="px-4 py-4">Line Total</th>
                </tr>
              </thead>
              <tbody>
                {invoice.lineItems.map((item) => (
                  <tr key={item.id} className="border-t border-slate-200 text-slate-700">
                    <td className="px-4 py-4 font-medium text-slate-950">{item.itemName}</td>
                    <td className="px-4 py-4">{item.description || "-"}</td>
                    <td className="px-4 py-4">{item.quantity}</td>
                    <td className="px-4 py-4">{formatCurrency(item.unitPrice, invoice.currency)}</td>
                    <td className="px-4 py-4">{item.taxRate}%</td>
                    <td className="px-4 py-4">{formatCurrency(item.itemDiscount, invoice.currency)}</td>
                    <td className="px-4 py-4 font-medium text-slate-950">{formatCurrency(item.lineTotal, invoice.currency)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <section className="mt-6 rounded-[24px] border border-slate-200 bg-slate-50 p-5">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">Payment History</p>
            <p className="mt-2 text-sm leading-7 text-slate-500">
              Review every recorded payment, method, and reference attached to this invoice.
            </p>

            {invoice.payments.length === 0 ? (
              <div className="mt-4 rounded-[20px] border border-dashed border-slate-300 bg-white px-4 py-5 text-sm text-slate-500">
                No payments have been recorded yet.
              </div>
            ) : (
              <div className="mt-4 overflow-hidden rounded-[20px] border border-slate-200 bg-white">
                <table className="min-w-full border-separate border-spacing-0 text-sm">
                  <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    <tr>
                      <th className="px-4 py-4">Date</th>
                      <th className="px-4 py-4">Amount</th>
                      <th className="px-4 py-4">Method</th>
                      <th className="px-4 py-4">Reference</th>
                      <th className="px-4 py-4">Recorded By</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoice.payments.map((payment) => (
                      <tr key={payment.id} className="border-t border-slate-200 text-slate-700">
                        <td className="px-4 py-4">{formatAdminDate(payment.paymentDate)}</td>
                        <td className="px-4 py-4 font-medium text-slate-950">{formatCurrency(payment.amount, invoice.currency)}</td>
                        <td className="px-4 py-4">{getInvoicePaymentMethodLabel(payment.paymentMethod)}</td>
                        <td className="px-4 py-4">{payment.transactionReference || "-"}</td>
                        <td className="px-4 py-4">{payment.recordedBy.name || payment.recordedBy.email}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {supplementalSections.length > 0 ? (
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              {supplementalSections.map((section) => (
                <section key={section.label} className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">{section.label}</p>
                  <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-700">{section.content}</p>
                </section>
              ))}
            </div>
          ) : null}
        </section>

        <section className="space-y-5">
          <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">Totals</p>
            <dl className="mt-4 space-y-3 text-sm text-slate-600">
              <div className="flex items-center justify-between gap-4">
                <dt>Subtotal</dt>
                <dd className="font-medium text-slate-950">{formatCurrency(invoice.subtotal, invoice.currency)}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt>Tax Total</dt>
                <dd className="font-medium text-slate-950">{formatCurrency(invoice.taxTotal, invoice.currency)}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt>Discount</dt>
                <dd className="font-medium text-slate-950">
                  {invoice.discountType === "PERCENTAGE"
                    ? `${invoice.discountValue}%`
                    : formatCurrency(invoice.discountValue, invoice.currency)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt>Shipping</dt>
                <dd className="font-medium text-slate-950">{formatCurrency(invoice.shippingAmount, invoice.currency)}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-slate-200 pt-3">
                <dt>Grand Total</dt>
                <dd className="text-base font-semibold text-slate-950">{formatCurrency(invoice.total, invoice.currency)}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt>Amount Paid</dt>
                <dd className="font-medium text-slate-950">{formatCurrency(invoice.amountPaid, invoice.currency)}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt>Balance Due</dt>
                <dd className="text-base font-semibold text-slate-950">{formatCurrency(invoice.balanceDue, invoice.currency)}</dd>
              </div>
            </dl>
          </div>
        </section>
      </div>
    </div>
  );
}
