import type { Metadata } from "next";

import { ServicesOverviewPage } from "@/components/public/services/services-overview-page";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Tuntu Buntu's core digital services across SaaS platforms, AI integration, websites, and apps.",
};

export default function ServicesRoutePage() {
  return <ServicesOverviewPage />;
}
