import type { Metadata } from "next";

import { PublicShell } from "@/components/layout/public-shell";

export const metadata: Metadata = {
  title: "Home",
  description: "Public-facing website experience for Tuntubuntu.",
};

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <PublicShell>{children}</PublicShell>;
}
