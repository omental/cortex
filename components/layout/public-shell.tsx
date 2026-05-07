"use client";

import { SiteFooter } from "@/components/home/site-footer";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function PublicShell({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const showDefaultHeader =
    pathname !== "/" &&
    pathname !== "/projects" &&
    !pathname.startsWith("/projects/") &&
    pathname !== "/services" &&
    !pathname.startsWith("/services/") &&
    !pathname.startsWith("/contact") &&
    !pathname.startsWith("/start-a-project");
  const showFooter = pathname !== "/";

  return (
    <div className="min-h-screen bg-background">
      {showDefaultHeader ? (
        <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur">
          <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12">
            <Link href="/" className="text-lg font-semibold tracking-tight text-slate-950">
              Tuntubuntu
            </Link>
            <nav className="flex items-center gap-5 text-sm text-slate-600">
              <Link href="/" className="transition hover:text-slate-950">
                Home
              </Link>
              <Link href="/blog" className="transition hover:text-slate-950">
                Blog
              </Link>
              <Link href="/projects" className="transition hover:text-slate-950">
                Projects
              </Link>
              <Link href="/admin/dashboard" className="transition hover:text-slate-950">
                Admin
              </Link>
            </nav>
          </div>
        </header>
      ) : null}
      {children}
      {showFooter ? <SiteFooter /> : null}
    </div>
  );
}
