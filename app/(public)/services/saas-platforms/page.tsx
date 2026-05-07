import type { Metadata } from "next";

import { SaaSPlatformsPage } from "@/components/public/services/saas-platforms-page";

export const metadata: Metadata = {
  title: "SaaS Platforms",
  description: "Scalable SaaS products built for real business operations, reliability, and long-term growth.",
};

export default function SaaSPlatformsServicePage() {
  return <SaaSPlatformsPage />;
}
