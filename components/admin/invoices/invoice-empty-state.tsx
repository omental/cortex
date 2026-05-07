import Link from "next/link";

export function InvoiceEmptyState({ searchQuery }: { searchQuery: string }) {
  if (searchQuery) {
    return (
      <section className="rounded-[24px] border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
        <h2 className="text-xl font-semibold tracking-tight text-slate-950">No invoices match that search</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600">
          Try a different invoice number, billing email, or client name to find the record you need.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-[24px] border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
      <h2 className="text-xl font-semibold tracking-tight text-slate-950">No invoices yet</h2>
      <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600">
        Create your first invoice to start tracking billing details, balances, and line item summaries inside the dashboard.
      </p>
      <Link
        href="/admin/invoices/new"
        className="mt-5 inline-flex rounded-full bg-slate-950 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
      >
        Create invoice
      </Link>
    </section>
  );
}
