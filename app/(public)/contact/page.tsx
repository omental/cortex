import type { Metadata } from "next";

import { ContactPage } from "@/components/public/contact-page";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Tell Tuntu Buntu about your project, product idea, or business challenge and start the right digital build path.",
};

export default function ContactRoutePage() {
  return <ContactPage />;
}
