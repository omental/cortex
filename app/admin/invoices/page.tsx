import Link from "next/link";
import { Search } from "lucide-react";

import { getInvoices } from "@/app/admin/invoices/actions";
import { DeleteInvoiceButton } from "@/components/admin/invoices/delete-invoice-button";
import { InvoiceMutationButton } from "@/components/admin/invoices/invoice-mutation-button";
import { InvoiceEmptyState } from "@/components/admin/invoices/invoice-empty-state";
import { RecordPaymentButton } from "@/components/admin/invoices/record-payment-button";
import { InvoiceStatusBadge } from "@/components/admin/invoices/invoice-status-badge";
import { AdminPageHeader } from "@/components/admin/layout/admin-page-header";
import { formatAdminDate } from "@/lib/format";
import type { InvoicePaymentStateFilter } from "@/types/invoice";

type AdminInvoicesPageProps = {
  searchParams?: Promise<{
    q?: string;
    status?: string;
    paymentState?: string;
    dateFrom?: string;
    dateTo?: string;
    page?: string;
  }>;
};

function formatCurrency(value: string, currency: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(value));
}

export default async function AdminInvoicesPage({ searchParams }: AdminInvoicesPageProps) {
  const params = (await searchParams) ?? {};
  const query = params.q?.trim() ?? "";
  const status = (params.status?.trim().toUpperCase() || "ALL") as
    | "ALL"
    | "DRAFT"
    | "SENT"
    | "PARTIALLY_PAID"
    | "PAID"
    | "CANCELLED";
  const paymentState = (params.paymentState?.trim().toUpperCase() || "ALL") as InvoicePaymentStateFilter;
  const dateFrom = params.dateFrom?.trim() ?? "";
  const dateTo = params.dateTo?.trim() ?? "";
  const page = Math.max(Number(params.page || "1") || 1, 1);
  const result = await getInvoices({ query, status, paymentState, dateFrom, dateTo, page });
  const today = new Date();

  return (
    <div>
      <AdminPageHeader
        eyebrow="Billing"
        title="Invoices"
        description="Create, review, and track invoice balances from a structured billing workspace inside the admin dashboard."
        actions={[{ label: "Create Invoice", href: "/admin/invoices/new" }]}
      />

      <section className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-5">
          <form className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_200px_200px_180px_180px_auto] lg:items-center">
            <label className="flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 shadow-sm">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="search"
                name="q"
                defaultValue={query}
                placeholder="Search by invoice number, billing name, or email"
                className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
              />
            </label>

            <select
              name="status"
              defaultValue={status}
              className="rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
            >
              <option value="ALL">All statuses</option>
              <option value="DRAFT">Draft</option>
              <option value="SENT">Sent</option>
              <option value="PARTIALLY_PAID">Partially Paid</option>
              <option value="PAID">Paid</option>
              <option value="CANCELLED">Cancelled</option>
            </select>

            <select
              name="paymentState"
              defaultValue={paymentState}
              className="rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
            >
              <option value="ALL">All payment states</option>
              <option value="UNPAID">Unpaid</option>
              <option value="PARTIALLY_PAID">Partially paid</option>
              <option value="PAID">Paid in full</option>
            </select>

            <input
              type="date"
              name="dateFrom"
              defaultValue={dateFrom}
              className="rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
            />

            <input
              type="date"
              name="dateTo"
              defaultValue={dateTo}
              className="rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
            />

            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
            >
              Apply Filters
            </button>
          </form>

          <p className="text-sm text-slate-500">
            {result.totalCount} {result.totalCount === 1 ? "invoice" : "invoices"}
          </p>
        </div>

        {result.invoices.length === 0 ? (
          <div className="pt-6">
            <InvoiceEmptyState searchQuery={query} />
          </div>
        ) : (
          <>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full border-separate border-spacing-y-3">
                <thead>
                  <tr className="text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    <th className="px-4 py-2">Invoice Number</th>
                    <th className="px-4 py-2">Client Name</th>
                    <th className="px-4 py-2">Client Email</th>
                    <th className="px-4 py-2">Issue Date</th>
                    <th className="px-4 py-2">Due Date</th>
                    <th className="px-4 py-2">Status</th>
                    <th className="px-4 py-2">Currency</th>
                    <th className="px-4 py-2">Total Amount</th>
                    <th className="px-4 py-2">Paid Amount</th>
                    <th className="px-4 py-2">Balance Due</th>
                    <th className="px-4 py-2">Created By</th>
                    <th className="px-4 py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {result.invoices.map((invoice) => {
                    const isOverdue =
                      invoice.dueDate < today &&
                      invoice.status !== "PAID" &&
                      invoice.status !== "CANCELLED" &&
                      Number(invoice.balanceDue) > 0;

                    return (
                      <tr key={invoice.id} className="rounded-[24px] bg-slate-50 text-sm text-slate-700">
                        <td className="rounded-l-[24px] px-4 py-4">
                          <div>
                            <p className="font-medium text-slate-950">{invoice.invoiceNumber}</p>
                            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-slate-500">Invoice</p>
                          </div>
                        </td>
                        <td className="px-4 py-4">{invoice.billingName}</td>
                        <td className="px-4 py-4">{invoice.billingEmail}</td>
                        <td className="px-4 py-4">{formatAdminDate(invoice.issueDate)}</td>
                        <td className="px-4 py-4">
                          <div className={isOverdue ? "font-medium text-rose-700" : ""}>{formatAdminDate(invoice.dueDate)}</div>
                          {isOverdue ? <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-rose-600">Overdue</p> : null}
                        </td>
                        <td className="px-4 py-4">
                          <InvoiceStatusBadge status={invoice.status} />
                        </td>
                        <td className="px-4 py-4">{invoice.currency}</td>
                        <td className="px-4 py-4">{formatCurrency(invoice.total, invoice.currency)}</td>
                        <td className="px-4 py-4">{formatCurrency(invoice.amountPaid, invoice.currency)}</td>
                        <td className={`px-4 py-4 ${isOverdue ? "font-semibold text-rose-700" : ""}`}>
                          {formatCurrency(invoice.balanceDue, invoice.currency)}
                        </td>
                        <td className="px-4 py-4">{invoice.createdBy.name}</td>
                        <td className="rounded-r-[24px] px-4 py-4">
                          <div className="flex min-w-[340px] flex-wrap items-center gap-2">
                            <Link
                              href={`/admin/invoices/${invoice.id}`}
                              className="inline-flex rounded-full border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
                            >
                              View
                            </Link>
                            <Link
                              href={`/admin/invoices/${invoice.id}/edit`}
                              className="inline-flex rounded-full border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
                            >
                              Edit
                            </Link>
                            <Link
                              href={`/admin/invoices/${invoice.id}/pdf`}
                              className="inline-flex rounded-full border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
                            >
                              Download PDF
                            </Link>
                            <Link
                              href={`/admin/invoices/${invoice.id}?print=1`}
                              className="inline-flex rounded-full border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
                            >
                              Print
                            </Link>
                            <InvoiceMutationButton
                              invoiceId={invoice.id}
                              intent="duplicate"
                              label="Duplicate"
                              redirectOnDuplicate
                            />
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
                              confirmMessage={`Cancel invoice \"${invoice.invoiceNumber}\"? Payments will remain in history, but no new payments can be recorded.`}
                            />
                            <DeleteInvoiceButton invoiceId={invoice.id} invoiceNumber={invoice.invoiceNumber} />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {result.totalPages > 1 ? (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
                <p className="text-sm text-slate-500">
                  Page {result.page} of {result.totalPages}
                </p>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/admin/invoices?q=${encodeURIComponent(query)}&status=${status}&paymentState=${paymentState}&dateFrom=${encodeURIComponent(dateFrom)}&dateTo=${encodeURIComponent(dateTo)}&page=${Math.max(result.page - 1, 1)}`}
                    className={`inline-flex rounded-full border px-4 py-2 text-sm font-medium transition ${
                      result.page === 1
                        ? "pointer-events-none border-slate-200 bg-slate-100 text-slate-400"
                        : "border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-950"
                    }`}
                  >
                    Previous
                  </Link>
                  <Link
                    href={`/admin/invoices?q=${encodeURIComponent(query)}&status=${status}&paymentState=${paymentState}&dateFrom=${encodeURIComponent(dateFrom)}&dateTo=${encodeURIComponent(dateTo)}&page=${Math.min(result.page + 1, result.totalPages)}`}
                    className={`inline-flex rounded-full border px-4 py-2 text-sm font-medium transition ${
                      result.page >= result.totalPages
                        ? "pointer-events-none border-slate-200 bg-slate-100 text-slate-400"
                        : "border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-950"
                    }`}
                  >
                    Next
                  </Link>
                </div>
              </div>
            ) : null}
          </>
        )}
      </section>
    </div>
  );
}
