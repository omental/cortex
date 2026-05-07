"use client";

import { useState } from "react";

import { AdminSidebar } from "@/components/admin/layout/admin-sidebar";
import { AdminTopbar } from "@/components/admin/layout/admin-topbar";
import type { AuthenticatedUser } from "@/lib/auth";

type AdminShellProps = Readonly<{
  children: React.ReactNode;
  currentUser: AuthenticatedUser;
}>;

export function AdminShell({ children, currentUser }: AdminShellProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="admin-shell min-h-screen bg-[linear-gradient(180deg,#f8fafc_0%,#f1f5f9_100%)] text-slate-950">
      <div className="grid min-h-screen lg:grid-cols-[288px_1fr]">
        <div className="admin-sidebar-shell">
          <AdminSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        </div>
        <div className="relative flex min-h-screen flex-col">
          <div className="absolute inset-x-0 top-0 h-48 bg-[radial-gradient(circle_at_top,rgba(15,23,42,0.06),transparent_65%)]" />
          <div className="admin-topbar-shell">
            <AdminTopbar currentUser={currentUser} onMenuToggle={() => setIsSidebarOpen((current) => !current)} />
          </div>
          <main className="admin-main-shell relative flex-1 px-4 pb-8 pt-4 sm:px-6 lg:px-8 lg:pb-10 lg:pt-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
