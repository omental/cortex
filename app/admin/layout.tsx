import type { Metadata } from "next";

import { AdminShell } from "@/components/admin/layout/admin-shell";
import { requireAuth } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin",
  description: "Administration area for managing content and platform settings.",
};

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const currentUser = await requireAuth();

  return <AdminShell currentUser={currentUser}>{children}</AdminShell>;
}
