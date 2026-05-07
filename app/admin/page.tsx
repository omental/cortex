import type { Route } from "next";
import Link from "next/link";
import { ArrowRight, FileText, NotebookTabs, PenSquare, Settings2 } from "lucide-react";

import { AdminPageHeader } from "@/components/admin/layout/admin-page-header";

const quickActions: {
  title: string;
  description: string;
  href: Route;
  icon: typeof PenSquare;
}[] = [
  {
    title: "Create a new post",
    description: "Start an editorial draft using the new post shell.",
    href: "/admin/posts/new",
    icon: PenSquare,
  },
  {
    title: "Review all posts",
    description: "Open the posts table and manage the publishing queue.",
    href: "/admin/posts",
    icon: FileText,
  },
  {
    title: "Adjust site settings",
    description: "Reserve this path for global brand and platform controls.",
    href: "/admin/settings",
    icon: Settings2,
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Overview"
        title="Tuntubuntu admin"
        description="A focused editorial foundation for content operations, settings, and the posts workflow."
      />

      <section className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Posts module", value: "Ready", note: "List, new, and edit shells are in place." },
          { label: "Publishing flow", value: "Shell", note: "Draft and publish controls are prepared for future logic." },
          { label: "SEO rail", value: "Prepared", note: "Sidebar placeholders are ready without locking in the final UX." },
        ].map((item) => (
          <article key={item.label} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">{item.label}</p>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">{item.value}</p>
            <p className="mt-3 text-sm leading-6 text-slate-600">{item.note}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <article className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Recent content</p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-950">Content workspace</h2>
            </div>
            <NotebookTabs className="h-5 w-5 text-slate-400" />
          </div>

          <div className="mt-6 rounded-[24px] border border-dashed border-slate-300 bg-slate-50 px-6 py-10">
            <p className="text-sm font-medium text-slate-900">Your recent content activity will appear here.</p>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
              This placeholder is intentionally simple so we can grow into recent drafts, revision history, and team
              activity later without adding fake analytics noise now.
            </p>
          </div>
        </article>

        <article className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Quick actions</p>
          <div className="mt-5 space-y-3">
            {quickActions.map(({ title, description, href, icon: Icon }) => (
              <Link
                key={title}
                href={href}
                className="flex items-start justify-between gap-4 rounded-[24px] border border-slate-200 px-4 py-4 transition hover:border-slate-300 hover:bg-slate-50"
              >
                <div className="flex gap-3">
                  <div className="rounded-2xl bg-slate-100 p-3 text-slate-700">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-950">{title}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
                  </div>
                </div>
                <ArrowRight className="mt-1 h-4 w-4 text-slate-400" />
              </Link>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
