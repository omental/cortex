import Link from "next/link";

export default function InvoiceNotFoundPage() {
  return (
    <section className="rounded-[28px] border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm">
      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">Invoices</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">Invoice not found</h1>
      <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600">
        The invoice you were trying to edit no longer exists or has already been removed.
      </p>
      <Link
        href="/admin/invoices"
        className="mt-6 inline-flex rounded-full bg-slate-950 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
      >
        Back to invoices
      </Link>
    </section>
  );
}
