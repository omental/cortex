import Link from "next/link";
import type { Route } from "next";
import Image from "next/image";
import {
  BarChart3,
  BellRing,
  BrainCircuit,
  Cable,
  CreditCard,
  Database,
  LayoutDashboard,
  LockKeyhole,
  Network,
  ServerCog,
  ShieldCheck,
  UserCog,
} from "lucide-react";

import { HomeHeader } from "@/components/home/home-header";
import { ServiceImagePlaceholder } from "@/components/public/services/service-image-placeholder";
import { ServiceReveal } from "@/components/public/services/service-reveal";

import styles from "@/components/public/services/saas-platforms-page.module.css";

const trustItems = [
  "Multi-tenant SaaS",
  "Admin Dashboards",
  "Workflow Automation",
  "Client Portals",
  "Reporting Systems",
  "Platform Integrations",
];

const buildCards = [
  {
    title: "Multi-Tenant SaaS",
    description:
      "Platforms designed to support multiple clients securely with structured access, isolated data, and scalable architecture.",
    Icon: ServerCog,
  },
  {
    title: "Admin & Analytics Dashboards",
    description:
      "Operational dashboards built for visibility, reporting, monitoring, and better business decisions.",
    Icon: LayoutDashboard,
  },
  {
    title: "Workflow Automation Systems",
    description:
      "Custom platform logic that reduces manual work and improves operational efficiency.",
    Icon: BrainCircuit,
  },
  {
    title: "API & System Integrations",
    description:
      "Integrated SaaS ecosystems connected to payments, CRMs, internal tools, and external services.",
    Icon: Cable,
  },
];

const problemPoints = [
  {
    title: "Weak architecture",
    text: "Early shortcuts create fragile systems that cannot absorb scale, teams, or new requirements gracefully.",
  },
  {
    title: "Poor operational UX",
    text: "Interfaces look polished but fail the people who depend on them every day to move work forward.",
  },
  {
    title: "Disconnected workflows",
    text: "Business logic gets split across spreadsheets, inboxes, dashboards, and undocumented handoffs.",
  },
  {
    title: "Difficult maintenance",
    text: "Growth becomes expensive when the platform cannot evolve safely or predictably after launch.",
  },
  {
    title: "No scalability planning",
    text: "Products hit ceilings because they were never designed around tenancy, permissions, reporting, or growth paths.",
  },
  {
    title: "Built like marketing sites",
    text: "SaaS products need systems thinking, not brochure-site thinking with a login bolted on later.",
  },
];

const approachSteps = [
  {
    title: "Discovery & Product Thinking",
    text: "We identify the operational reality behind the platform so priorities are grounded in real workflows and users.",
  },
  {
    title: "System Architecture Design",
    text: "We define the technical structure early so the product can support scale, permissions, reliability, and integration.",
  },
  {
    title: "UX for Real Workflows",
    text: "We design around actual tasks, not abstract screens, so the platform feels faster and more useful from day one.",
  },
  {
    title: "Scalable Development",
    text: "We build the platform in a way that is modular, maintainable, and ready for phased feature expansion.",
  },
  {
    title: "Iteration & Growth Readiness",
    text: "We prepare the product for operational learning, new features, and long-term product maturity after launch.",
  },
];

const capabilities = [
  { label: "Authentication & Role Systems", Icon: LockKeyhole },
  { label: "Multi-Tenant Setup", Icon: Network },
  { label: "Subscription & Billing Logic", Icon: CreditCard },
  { label: "Admin Panels", Icon: LayoutDashboard },
  { label: "Notifications", Icon: BellRing },
  { label: "Analytics & Reporting", Icon: BarChart3 },
  { label: "API Connections", Icon: Cable },
  { label: "User Management", Icon: UserCog },
  { label: "Secure Data Structures", Icon: ShieldCheck },
  { label: "Workflow Automation", Icon: Database },
];

const techStack = [
  "Next.js",
  "Supabase",
  "PostgreSQL",
  "APIs",
  "Cloud Infrastructure",
  "Authentication Systems",
  "Realtime Features",
  "Scalable Frontend Architecture",
];

const values = [
  {
    title: "Scalable Architecture",
    text: "Foundations that support more users, more workflows, and more business logic over time.",
  },
  {
    title: "Better Operations",
    text: "A system designed to reduce friction and give teams better control over how work moves.",
  },
  {
    title: "Faster Workflows",
    text: "Purpose-built platform logic that removes repetitive steps and speeds up critical tasks.",
  },
  {
    title: "Easier Maintenance",
    text: "Clearer structure makes future changes, fixes, and feature additions much more manageable.",
  },
  {
    title: "Long-Term Product Readiness",
    text: "Built to evolve from version one into a stronger, more mature platform without starting over.",
  },
];

const relatedServices = [
  {
    title: "AI Integration",
    description:
      "Practical AI and intelligent automation integrated into systems to improve workflows and decision-making.",
    href: "/services/ai-integration" as Route,
  },
  {
    title: "Websites",
    description:
      "Modern, high-performance websites focused on clarity, speed, and conversion.",
    href: "/services/websites" as Route,
  },
  {
    title: "Apps",
    description:
      "Mobile applications designed to integrate seamlessly with business systems and users.",
    href: "/services/apps" as Route,
  },
];

export function SaaSPlatformsPage() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <HomeHeader />

        <section className={styles.hero}>
          <ServiceReveal className={styles.heroCopy}>
            <span className={styles.eyebrow}>Product Engineering</span>
            <h1 className={styles.headline}>
              SaaS Platforms
              <br />
              Built for Scale. Designed for Reality.
            </h1>
            <p className={styles.supporting}>
              We design and develop scalable SaaS platforms that support real business operations,
              streamline workflows, and create long-term digital infrastructure for growth.
            </p>

            <div className={styles.heroActions}>
              <Link href="/start-a-project" className={styles.primaryButton}>
                Start Your SaaS Project
              </Link>
              <Link href="/projects" className={styles.secondaryButton}>
                View Case Studies
              </Link>
            </div>
          </ServiceReveal>

          <ServiceReveal className={styles.heroVisualWrap} delay={0.08} distance={36}>
            <div className={styles.heroVisualAura} aria-hidden="true" />
            <div className={styles.heroVisual}>
              <div className={styles.heroImageFrame}>
                <Image
                  src="/saas-hero-image.webp"
                  alt="SaaS dashboard hero visual"
                  fill
                  priority
                  className={styles.heroImage}
                />
              </div>
            </div>
          </ServiceReveal>
        </section>

        <ServiceReveal className={styles.trustStrip} delay={0.04}>
          {trustItems.map((item) => (
            <div key={item} className={styles.trustItem}>
              {item}
            </div>
          ))}
        </ServiceReveal>

        <section className={styles.section}>
          <ServiceReveal className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>What We Build</span>
            <h2 className={styles.sectionTitle}>SaaS platforms designed as operational systems, not surface-level products.</h2>
          </ServiceReveal>

          <div className={styles.buildGrid}>
            {buildCards.map(({ title, description, Icon }, index) => (
              <ServiceReveal key={title} className={styles.card} delay={index * 0.05}>
                <span className={styles.cardIcon}>
                  <Icon size={22} strokeWidth={1.9} />
                </span>
                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.cardText}>{description}</p>
              </ServiceReveal>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <ServiceReveal className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Challenge</span>
            <h2 className={styles.sectionTitle}>Most SaaS Products Fail Before They Scale</h2>
            <p className={styles.sectionText}>
              Many platforms are built quickly without proper architecture, workflow planning, or system thinking.
              They may look good at launch but become difficult to maintain, expand, or operate reliably.
            </p>
          </ServiceReveal>

          <div className={styles.problemLayout}>
            <ServiceReveal className={styles.problemPanel}>
              <div className={styles.problemPoints}>
                {problemPoints.map((point) => (
                  <div key={point.title} className={styles.problemPoint}>
                    <span className={styles.problemMarker} aria-hidden="true" />
                    <div>
                      <h3 className={styles.problemPointTitle}>{point.title}</h3>
                      <p className={styles.problemPointText}>{point.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ServiceReveal>

            <ServiceReveal delay={0.08}>
              {/* Placeholder slot: problem section supporting visual */}
              <ServiceImagePlaceholder label="Operational Systems Placeholder" />
            </ServiceReveal>
          </div>
        </section>

        <section className={styles.section}>
          <ServiceReveal className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Approach</span>
            <h2 className={styles.sectionTitle}>We Build Systems, Not Just Interfaces</h2>
          </ServiceReveal>

          <div className={styles.timeline}>
            {approachSteps.map((step, index) => (
              <ServiceReveal key={step.title} className={styles.timelineStep} delay={index * 0.04}>
                <span className={styles.timelineIndex} aria-hidden="true" />
                <h3 className={styles.timelineTitle}>
                  {index + 1}. {step.title}
                </h3>
                <p className={styles.timelineText}>{step.text}</p>
              </ServiceReveal>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <ServiceReveal className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Capabilities</span>
            <h2 className={styles.sectionTitle}>The platform capabilities that make SaaS products truly useful.</h2>
          </ServiceReveal>

          <div className={styles.capabilitiesGrid}>
            {capabilities.map(({ label, Icon }, index) => (
              <ServiceReveal key={label} className={styles.capability} delay={index * 0.03}>
                <div>
                  <Icon size={20} strokeWidth={1.85} className="mx-auto mb-3 text-[#7bd8ff]" />
                  <div>{label}</div>
                </div>
              </ServiceReveal>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <ServiceReveal className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Visual Showcase</span>
            <h2 className={styles.sectionTitle}>A premium product system should feel structured, powerful, and operational.</h2>
          </ServiceReveal>

          <div className={styles.showcase}>
            <ServiceReveal delay={0.03}>
              {/* Placeholder slot: showcase main visual */}
              <ServiceImagePlaceholder label="Showcase Main Product Visual" className={styles.showcaseMain} />
            </ServiceReveal>

            <div className={styles.showcaseSide}>
              <ServiceReveal delay={0.09}>
                {/* Placeholder slot: showcase secondary visual 1 */}
                <ServiceImagePlaceholder label="Showcase Secondary Visual 1" className={styles.showcaseSmall} />
              </ServiceReveal>
              <ServiceReveal delay={0.14}>
                {/* Placeholder slot: showcase secondary visual 2 */}
                <ServiceImagePlaceholder label="Showcase Secondary Visual 2" className={styles.showcaseSmall} />
              </ServiceReveal>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <ServiceReveal className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Technology</span>
            <h2 className={styles.sectionTitle}>Built With Modern Product Infrastructure</h2>
          </ServiceReveal>

          <ServiceReveal className={styles.stackGrid}>
            {techStack.map((item) => (
              <span key={item} className={styles.stackPill}>
                {item}
              </span>
            ))}
          </ServiceReveal>
        </section>

        <section className={styles.section}>
          <ServiceReveal className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Value</span>
            <h2 className={styles.sectionTitle}>Built for Growth. Designed for Longevity.</h2>
          </ServiceReveal>

          <div className={styles.valueGrid}>
            {values.map((value, index) => (
              <ServiceReveal key={value.title} className={styles.valueCard} delay={index * 0.04}>
                <h3 className={styles.valueTitle}>{value.title}</h3>
                <p className={styles.valueText}>{value.text}</p>
              </ServiceReveal>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <ServiceReveal className={styles.ctaSection}>
            <div className={styles.ctaBody}>
              <span className={styles.sectionLabel}>Next Step</span>
              <h2 className={styles.sectionTitle}>Ready to Build Your SaaS Platform?</h2>
              <p className={styles.sectionText}>
                Let’s turn your product idea, internal system, or service platform into a scalable, production-ready
                SaaS experience.
              </p>

              <div className={styles.heroActions}>
                <Link href="/start-a-project" className={styles.primaryButton}>
                  Start a Project
                </Link>
                <Link href="/contact" className={styles.secondaryButton}>
                  Contact
                </Link>
              </div>
            </div>
          </ServiceReveal>
        </section>

        <section className={styles.section}>
          <ServiceReveal className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Related Services</span>
            <h2 className={styles.sectionTitle}>Adjacent capabilities for teams building serious digital products.</h2>
          </ServiceReveal>

          <div className={styles.relatedGrid}>
            {relatedServices.map((service, index) => (
              <ServiceReveal key={service.title} delay={index * 0.05}>
                <Link href={service.href} className={styles.relatedCard}>
                  <h3 className={styles.relatedTitle}>{service.title}</h3>
                  <p className={styles.relatedText}>{service.description}</p>
                </Link>
              </ServiceReveal>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
