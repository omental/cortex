import Link from "next/link";
import { ArrowLeft, Construction } from "lucide-react";

type PlaceholderPageProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PlaceholderPage({ eyebrow, title, description }: PlaceholderPageProps) {
  return (
    <section className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
      <div className="mb-6 inline-flex rounded-2xl bg-amber-50 p-3 text-amber-700">
        <Construction className="h-5 w-5" />
      </div>
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">{eyebrow}</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">{title}</h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">{description}</p>
      <Link
        href="/admin/dashboard"
        className="mt-8 inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to dashboard
      </Link>
    </section>
  );
}
