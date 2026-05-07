import type { Metadata } from "next";

import { AppsPage } from "@/components/public/services/apps-page";

export const metadata: Metadata = {
  title: "Apps",
  description: "Mobile applications designed to integrate seamlessly with business systems and users.",
};

export default function AppsServicePage() {
  return <AppsPage />;
}
