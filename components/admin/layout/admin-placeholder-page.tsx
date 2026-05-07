import { Construction } from "lucide-react";

import { AdminPageHeader } from "@/components/admin/layout/admin-page-header";

type AdminPlaceholderPageProps = {
  title: string;
  description: string;
};

export function AdminPlaceholderPage({ title, description }: AdminPlaceholderPageProps) {
  return (
    <div>
      <AdminPageHeader eyebrow="Module" title={title} description={description} />
      <section className="rounded-[28px] border border-dashed border-slate-300 bg-white/80 p-10 text-center shadow-sm">
        <div className="mx-auto inline-flex rounded-2xl bg-slate-100 p-3 text-slate-700">
          <Construction className="h-5 w-5" />
        </div>
        <h2 className="mt-4 text-lg font-semibold text-slate-950">Foundation route ready</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600">
          This screen is intentionally lightweight so the admin shell feels complete while the posts module
          receives the detailed implementation first.
        </p>
      </section>
    </div>
  );
}
