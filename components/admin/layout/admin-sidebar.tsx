"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  FileStack,
  FileText,
  FolderKanban,
  Globe2,
  Image,
  LayoutDashboard,
  PanelsTopLeft,
  ReceiptText,
  Settings,
  Users,
  X,
} from "lucide-react";

import { adminNavigation } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const iconMap = {
  LayoutDashboard,
  FileText,
  FolderKanban,
  ReceiptText,
  FileStack,
  PanelsTopLeft,
  Image,
  Users,
  Globe2,
  Settings,
  BarChart3,
};

type AdminSidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      <div
        aria-hidden={!isOpen}
        className={cn(
          "fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm transition lg:hidden",
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={onClose}
      />

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[288px] flex-col border-r border-slate-200/80 bg-[linear-gradient(180deg,#0f172a_0%,#111827_100%)] text-slate-100 transition-transform lg:static lg:z-auto lg:w-auto lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-6 lg:block">
          <Link href="/admin" className="block" onClick={onClose}>
            <span className="text-[11px] uppercase tracking-[0.28em] text-slate-400">Tuntubuntu</span>
            <p className="mt-2 text-xl font-semibold tracking-tight text-white">Content Studio</p>
            <p className="mt-2 max-w-[180px] text-sm leading-6 text-slate-400">
              Editorial workspace for structured content and publishing.
            </p>
          </Link>
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 text-slate-300 transition hover:bg-white/5 hover:text-white lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-8 px-4 py-6">
          {adminNavigation.map((section) => (
            <div key={section.title}>
              <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                {section.title}
              </p>
              <div className="mt-3 space-y-1">
                {section.items.map((item) => {
                  const Icon = iconMap[item.icon];
                  const isActive =
                    item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        "group flex items-center gap-3 rounded-2xl px-3 py-3 text-sm transition",
                        isActive
                          ? "bg-white text-slate-950 shadow-sm"
                          : "text-slate-300 hover:bg-white/5 hover:text-white",
                      )}
                    >
                      <Icon
                        className={cn(
                          "h-4 w-4",
                          isActive ? "text-slate-950" : "text-slate-500 group-hover:text-slate-200",
                        )}
                      />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
            <p className="text-sm font-medium text-white">Posts module ready</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              The editor shell, settings rail, and list view are in place for future publishing workflows.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
