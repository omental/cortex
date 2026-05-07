import type { Metadata } from "next";

import { WebsitesPage } from "@/components/public/services/websites-page";

export const metadata: Metadata = {
  title: "Websites",
  description: "Modern, high-performance websites focused on clarity, speed, and conversion.",
};

export default function WebsitesServicePage() {
  return <WebsitesPage />;
}
