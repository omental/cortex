import type { Metadata } from "next";

import { StartProjectPage } from "@/components/public/start-project-page";

export const metadata: Metadata = {
  title: "Start a Project",
  description:
    "Submit a detailed Tuntu Buntu project request and share your goals, scope, timeline, and business context.",
};

export default function StartProjectRoutePage() {
  return <StartProjectPage />;
}
