import type { Route } from "next";
import Link from "next/link";

import { cn } from "@/lib/utils";

type AdminPageHeaderAction = {
  label: string;
  href?: Route;
  variant?: "default" | "secondary" | "ghost";
};

type AdminPageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: AdminPageHeaderAction[];
};

const actionClasses: Record<NonNullable<AdminPageHeaderAction["variant"]>, string> = {
  default: "bg-slate-950 text-white hover:bg-slate-800",
  secondary: "border border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-950",
  ghost: "bg-slate-100 text-slate-700 hover:bg-slate-200",
};

export function AdminPageHeader({ eyebrow, title, description, actions }: AdminPageHeaderProps) {
  return (
    <section className="mb-6 flex flex-col gap-4 rounded-[28px] border border-slate-200/80 bg-white/90 p-6 shadow-sm sm:p-7">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-3xl">
          {eyebrow ? (
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">{eyebrow}</p>
          ) : null}
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">{title}</h1>
          {description ? <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p> : null}
        </div>

        {actions?.length ? (
          <div className="flex flex-wrap gap-3">
            {actions.map((action) => {
              const variant = action.variant ?? "default";
              const className = cn(
                "inline-flex items-center justify-center rounded-full px-4 py-2.5 text-sm font-medium transition",
                actionClasses[variant],
              );

              return action.href ? (
                <Link key={`${action.label}-${action.href}`} href={action.href} className={className}>
                  {action.label}
                </Link>
              ) : (
                <button key={action.label} type="button" className={className}>
                  {action.label}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}
