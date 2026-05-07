"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, ChevronRight, PanelLeft, Search } from "lucide-react";

import { logoutAction } from "@/app/login/actions";
import type { AuthenticatedUser } from "@/lib/auth";

const routeLabels: Record<string, { section: string; page: string }> = {
  "/admin": { section: "Overview", page: "Dashboard" },
  "/admin/posts": { section: "Content", page: "Posts" },
  "/admin/posts/new": { section: "Content", page: "New post" },
  "/admin/projects": { section: "Content", page: "Projects" },
  "/admin/invoices": { section: "Billing", page: "Invoices" },
  "/admin/invoices/new": { section: "Billing", page: "New invoice" },
  "/admin/pages": { section: "Content", page: "Pages" },
  "/admin/menus": { section: "Content", page: "Menus" },
  "/admin/media": { section: "Content", page: "Media" },
  "/admin/users": { section: "Workspace", page: "Users" },
  "/admin/seo": { section: "Growth", page: "SEO" },
  "/admin/settings": { section: "System", page: "Settings" },
  "/admin/analytics": { section: "System", page: "Analytics" },
};

function getRouteMeta(pathname: string) {
  if (pathname.startsWith("/admin/posts/") && pathname.endsWith("/edit")) {
    return { section: "Content", page: "Edit post" };
  }

  if (pathname.startsWith("/admin/invoices/") && pathname.endsWith("/edit")) {
    return { section: "Billing", page: "Edit invoice" };
  }

  if (pathname.startsWith("/admin/invoices/")) {
    return { section: "Billing", page: "Invoice preview" };
  }

  return routeLabels[pathname] ?? { section: "Admin", page: "Workspace" };
}

type AdminTopbarProps = {
  currentUser: AuthenticatedUser;
  onMenuToggle: () => void;
};

export function AdminTopbar({ currentUser, onMenuToggle }: AdminTopbarProps) {
  const pathname = usePathname();
  const routeMeta = getRouteMeta(pathname);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur">
      <div className="flex h-20 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            aria-label="Toggle sidebar"
            onClick={onMenuToggle}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 transition hover:text-slate-950 lg:hidden"
          >
            <PanelLeft className="h-5 w-5" />
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <span>{routeMeta.section}</span>
              <ChevronRight className="h-4 w-4" />
              <span className="truncate text-slate-700">{routeMeta.page}</span>
            </div>
            <p className="mt-1 text-lg font-semibold tracking-tight text-slate-950">{routeMeta.page}</p>
          </div>
        </div>

        <div className="hidden flex-1 justify-center md:flex">
          <label className="flex w-full max-w-xl items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 shadow-sm">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              type="search"
              placeholder="Search the CMS"
              className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
            />
          </label>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="hidden rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-950 sm:inline-flex"
          >
            View site
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 transition hover:text-slate-950"
          >
            <Bell className="h-5 w-5" />
          </button>
          <div className="hidden rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-right shadow-sm md:block">
            <p className="text-sm font-medium text-slate-950">{currentUser.name}</p>
            <p className="text-xs text-slate-500">{currentUser.email}</p>
          </div>
          <form action={logoutAction}>
            <button
              type="submit"
              className="inline-flex rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
            >
              Logout
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
