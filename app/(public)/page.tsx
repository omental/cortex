import { AiInsightsSection } from "@/components/home/ai-insights-section";
import { AutomationProcessSection } from "@/components/home/automation-process-section";
import { FaqSection } from "@/components/home/faq-section";
import { Hero } from "@/components/home/hero";
import { SelectedProjectsSection } from "@/components/home/selected-projects-section";
import { SiteFooter } from "@/components/home/site-footer";
import { ScrollRevealStatements } from "@/components/home/scroll-reveal-statements";

export default async function PublicHomePage() {
  return (
    <>
      <Hero />
      <ScrollRevealStatements />
      <AutomationProcessSection />
      <SelectedProjectsSection />
      <FaqSection />
      <AiInsightsSection />
      <SiteFooter />
    </>
  );
}
