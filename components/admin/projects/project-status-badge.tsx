import type { ProjectStatus } from "@prisma/client";

import { cn } from "@/lib/utils";

const statusClasses: Record<ProjectStatus, string> = {
  DRAFT: "border-amber-200 bg-amber-50 text-amber-700",
  PUBLISHED: "border-emerald-200 bg-emerald-50 text-emerald-700",
  ARCHIVED: "border-slate-200 bg-slate-100 text-slate-600",
};

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.14em]",
        statusClasses[status],
      )}
    >
      {status}
    </span>
  );
}
