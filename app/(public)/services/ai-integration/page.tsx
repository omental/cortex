import type { Metadata } from "next";

import { AIIntegrationPage } from "@/components/public/services/ai-integration-page";

export const metadata: Metadata = {
  title: "AI Integration",
  description:
    "Practical AI and intelligent automation integrated into systems to improve workflows and decision-making.",
};

export default function AIIntegrationServicePage() {
  return <AIIntegrationPage />;
}
