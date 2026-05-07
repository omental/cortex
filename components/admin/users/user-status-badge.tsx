import type { UserRole, UserStatus } from "@prisma/client";

import { cn } from "@/lib/utils";

const statusClasses: Record<UserStatus, string> = {
  ACTIVE: "border-emerald-200 bg-emerald-50 text-emerald-700",
  INACTIVE: "border-slate-200 bg-slate-100 text-slate-600",
};

const roleClasses: Record<UserRole, string> = {
  ADMIN: "border-sky-200 bg-sky-50 text-sky-700",
  EDITOR: "border-violet-200 bg-violet-50 text-violet-700",
  AUTHOR: "border-amber-200 bg-amber-50 text-amber-700",
};

function Badge({ label, className }: { label: string; className: string }) {
  return (
    <span className={cn("inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.14em]", className)}>
      {label}
    </span>
  );
}

export function UserStatusBadge({ status }: { status: UserStatus }) {
  return <Badge label={status} className={statusClasses[status]} />;
}

export function UserRoleBadge({ role }: { role: UserRole }) {
  return <Badge label={role} className={roleClasses[role]} />;
}
