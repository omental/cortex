import type { InvoiceStatus } from "@prisma/client";

import { cn } from "@/lib/utils";

const statusClasses: Record<InvoiceStatus, string> = {
  DRAFT: "border-slate-200 bg-slate-100 text-slate-600",
  SENT: "border-sky-200 bg-sky-50 text-sky-700",
  PARTIALLY_PAID: "border-amber-200 bg-amber-50 text-amber-700",
  PAID: "border-emerald-200 bg-emerald-50 text-emerald-700",
  CANCELLED: "border-rose-200 bg-rose-50 text-rose-700",
};

export function InvoiceStatusBadge({ status }: { status: InvoiceStatus }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.14em]",
        statusClasses[status],
      )}
    >
      {status.replaceAll("_", " ")}
    </span>
  );
}
