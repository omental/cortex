"use client";

import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";

import { HomeHeader } from "@/components/home/home-header";

import styles from "@/components/public/services/ai-integration-page.module.css";

const trustItems = [
  "AI Assistants",
  "Workflow Automation",
  "Data Intelligence",
  "CRM Automation",
  "Internal Tools",
  "Decision Support",
];

const buildCards = [
  {
    title: "AI Assistants for Teams",
    description:
      "Custom assistants trained around business processes, documents, FAQs, support flows, and internal workflows.",
  },
  {
    title: "Workflow Automation",
    description:
      "Automate repetitive manual tasks across forms, CRMs, dashboards, emails, documents, and operational tools.",
  },
  {
    title: "Intelligent Dashboards",
    description:
      "Turn business data into summaries, insights, alerts, predictions, and decision-ready views.",
  },
  {
    title: "AI-Powered Product Features",
    description:
      "Add practical AI capabilities inside SaaS platforms, websites, portals, and mobile apps.",
  },
];

const disconnectedItems = [
  "Standalone chatbot",
  "Manual copy-paste",
  "No business context",
  "Scattered documents",
  "No approval flow",
  "No system memory",
];

const integratedItems = [
  "Connected to business data",
  "Automates real workflows",
  "Works inside dashboards",
  "Supports team decisions",
  "Includes approval logic",
  "Improves over time",
];

const approachSteps = [
  {
    title: "Workflow Discovery",
    text: "We identify repetitive tasks, decision points, bottlenecks, and high-value automation opportunities.",
  },
  {
    title: "Data & System Mapping",
    text: "We review where the data lives, how tools communicate, and what needs to be connected.",
  },
  {
    title: "AI Use Case Design",
    text: "We define assistants, automations, prompts, approval flows, and fallback logic before development starts.",
  },
  {
    title: "Integration & Development",
    text: "We connect AI features with dashboards, CRMs, SaaS platforms, APIs, forms, documents, and internal systems.",
  },
  {
    title: "Testing, Monitoring & Improvement",
    text: "We test accuracy, reliability, edge cases, user experience, and improve the system after real usage.",
  },
];

const capabilities = [
  "Custom AI Assistants",
  "Document Intelligence",
  "Workflow Automation",
  "CRM Automation",
  "AI Chatbots",
  "Data Summarization",
  "Decision Support",
  "Smart Search",
  "Report Generation",
  "Email Automation",
  "Lead Qualification",
  "Knowledge Base AI",
  "API Integrations",
  "Human Approval Flows",
];

const infrastructure = [
  "LLM APIs",
  "OpenAI / OpenRouter Ready",
  "Vector Search",
  "RAG Systems",
  "Embeddings",
  "Automation APIs",
  "Webhooks",
  "Role-Based Access",
  "Audit Logs",
  "Secure Data Flow",
  "Human-in-the-loop",
  "Monitoring",
];

const values = [
  {
    title: "Faster Operations",
    text: "Reduce repetitive work and let teams focus on higher-value decisions.",
  },
  {
    title: "Better Customer Support",
    text: "Help users and customers get answers faster through intelligent assistants and knowledge systems.",
  },
  {
    title: "Smarter Internal Tools",
    text: "Add summaries, recommendations, alerts, and automation inside dashboards and admin systems.",
  },
  {
    title: "Cleaner Workflows",
    text: "Connect disconnected systems and reduce copy-paste work between tools.",
  },
  {
    title: "Scalable Intelligence",
    text: "Start with one workflow and expand AI capabilities across the business over time.",
  },
];

const relatedServices = [
  {
    title: "SaaS Platforms",
    description:
      "Scalable SaaS products built for real business operations, reliability, and long-term growth.",
    href: "/services/saas-platforms" as Route,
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

const easeOut = [0.22, 1, 0.36, 1] as const;
const springTransition = {
  type: "spring",
  stiffness: 84,
  damping: 19,
  mass: 0.92,
} as const;

const heroStagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.05,
    },
  },
};

const sectionStagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.04,
    },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 34 },
  visible: {
    opacity: 1,
    y: 0,
    transition: springTransition,
  },
};

const softFade: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: easeOut,
    },
  },
};

const lineReveal: Variants = {
  hidden: { opacity: 0, y: "120%" },
  visible: {
    opacity: 1,
    y: "0%",
    transition: {
      duration: 0.98,
      ease: easeOut,
    },
  },
};

const imageShellReveal: Variants = {
  hidden: { opacity: 0, y: 42, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1.05,
      ease: easeOut,
    },
  },
};

const imageInnerReveal: Variants = {
  hidden: { scale: 1.08, opacity: 0.84 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 1.2,
      ease: easeOut,
    },
  },
};

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  amount?: number;
};

function Reveal({ children, className, delay = 0, amount = 0.2 }: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      transition={{ ...springTransition, delay }}
    >
      {children}
    </motion.div>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  titleLines: string[];
  text?: string;
  className?: string;
};

function SectionHeading({ eyebrow, titleLines, text, className }: SectionHeadingProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className}>
        {eyebrow ? <span className={styles.sectionLabel}>{eyebrow}</span> : null}
        <h2 className={styles.sectionTitle}>
          {titleLines.map((line) => (
            <span key={line} className={styles.titleLine}>
              {line}
            </span>
          ))}
        </h2>
        {text ? <p className={styles.sectionText}>{text}</p> : null}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      variants={sectionStagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {eyebrow ? (
        <motion.span className={styles.sectionLabel} variants={softFade}>
          {eyebrow}
        </motion.span>
      ) : null}
      <h2 className={styles.sectionTitle}>
        {titleLines.map((line) => (
          <span key={line} className={styles.titleLineWrap}>
            <motion.span className={styles.titleLine} variants={lineReveal}>
              {line}
            </motion.span>
          </span>
        ))}
      </h2>
      {text ? (
        <motion.p className={styles.sectionText} variants={softFade}>
          {text}
        </motion.p>
      ) : null}
    </motion.div>
  );
}

type VisualImageProps = {
  label: string;
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
};

function VisualImage({
  label,
  src,
  alt,
  className,
  sizes = "(max-width: 767px) 100vw, (max-width: 1100px) 92vw, 50vw",
}: VisualImageProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={`${styles.visualCard}${className ? ` ${className}` : ""}`}>
        <div className={styles.visualChrome} aria-hidden="true">
          <span className={styles.showcaseDot} />
          <span className={styles.showcaseDot} />
          <span className={styles.showcaseDot} />
        </div>
        <div className={styles.visualImageWrap}>
          <Image src={src} alt={alt} fill sizes={sizes} className={styles.visualImage} />
        </div>
        <span className={styles.visualLabel}>{label}</span>
      </div>
    );
  }

  return (
    <motion.div
      className={`${styles.visualCard}${className ? ` ${className}` : ""}`}
      variants={imageShellReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.28 }}
    >
      <div className={styles.visualChrome} aria-hidden="true">
        <span className={styles.showcaseDot} />
        <span className={styles.showcaseDot} />
        <span className={styles.showcaseDot} />
      </div>
      <motion.div className={styles.visualImageWrap} variants={imageInnerReveal}>
        <Image src={src} alt={alt} fill sizes={sizes} className={styles.visualImage} />
      </motion.div>
      <motion.span className={styles.visualLabel} variants={softFade}>
        {label}
      </motion.span>
    </motion.div>
  );
}

export function AIIntegrationPage() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const heroGlowY = useTransform(scrollYProgress, [0, 0.35], shouldReduceMotion ? [0, 0] : [0, -60]);
  const pageGlowScale = useTransform(scrollYProgress, [0, 0.45], shouldReduceMotion ? [1, 1] : [1, 1.14]);
  const showcaseY = useTransform(scrollYProgress, [0.12, 0.75], shouldReduceMotion ? [0, 0] : [0, -24]);
  const showcaseYAlt = useTransform(scrollYProgress, [0.12, 0.75], shouldReduceMotion ? [0, 0] : [0, -14]);

  return (
    <main className={styles.page}>
      <motion.div className={styles.pageGlow} style={{ y: heroGlowY, scale: pageGlowScale }} aria-hidden="true" />

      <div className={styles.container}>
        <HomeHeader />

        <section className={styles.hero}>
          <motion.div className={styles.heroCopy} variants={heroStagger} initial="hidden" animate="visible">
            <motion.span className={styles.eyebrow} variants={softFade}>
              AI Integration
            </motion.span>
            <h1 className={styles.headline}>
              {["AI Integration Built", "for Real Business", "Workflows."].map((line) => (
                <span key={line} className={styles.titleLineWrap}>
                  <motion.span className={styles.titleLine} variants={lineReveal}>
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.p className={styles.supporting} variants={fadeUp}>
              We connect intelligent automation, AI assistants, data workflows, and decision systems directly into
              the tools your business already uses.
            </motion.p>

            <motion.div className={styles.heroActions} variants={fadeUp}>
              <Link href="/start-a-project" className={styles.primaryButton}>
                Start AI Project
              </Link>
              <Link href="/contact" className={styles.secondaryButton}>
                Contact
              </Link>
            </motion.div>
          </motion.div>

          {shouldReduceMotion ? (
            <div className={styles.heroVisualWrap}>
              <div className={styles.heroVisualAura} aria-hidden="true" />
              <VisualImage
                label="AI workflow system visual"
                src="/ai-integration-hero.png"
                alt="AI workflow dashboard visual on a laptop screen"
                className={styles.heroVisualCard}
                sizes="(max-width: 1100px) 100vw, 48vw"
              />
            </div>
          ) : (
            <motion.div
              className={styles.heroVisualWrap}
              initial="hidden"
              animate="visible"
              variants={imageShellReveal}
              transition={{ duration: 1.12, delay: 0.24, ease: easeOut }}
            >
              <motion.div className={styles.heroVisualAura} style={{ y: heroGlowY }} aria-hidden="true" />
              <VisualImage
                label="AI workflow system visual"
                src="/ai-integration-hero.png"
                alt="AI workflow dashboard visual on a laptop screen"
                className={styles.heroVisualCard}
                sizes="(max-width: 1100px) 100vw, 48vw"
              />
            </motion.div>
          )}
        </section>

        <Reveal className={styles.trustStrip} delay={0.1}>
          {trustItems.map((item) => (
            <div key={item} className={styles.trustItem}>
              {item}
            </div>
          ))}
        </Reveal>

        <section className={styles.section}>
          <SectionHeading
            className={styles.sectionHeader}
            eyebrow="WHAT WE BUILD"
            titleLines={["AI systems designed to improve", "operations, not just impress users."]}
          />

          <motion.div
            className={styles.buildGrid}
            variants={sectionStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.18 }}
          >
            {buildCards.map((card) => (
              <motion.article key={card.title} className={styles.card} variants={fadeUp}>
                <span className={styles.cardIndex} aria-hidden="true" />
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardText}>{card.description}</p>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section className={styles.section}>
          <SectionHeading
            className={styles.sectionHeader}
            eyebrow="FROM AI TO OPERATIONS"
            titleLines={["AI becomes powerful when it is", "connected to your real systems."]}
          />

          <div className={styles.comparisonShell}>
            <Reveal className={styles.comparisonColumn}>
              <div className={`${styles.comparisonPanel} ${styles.comparisonPanelMuted}`}>
                <h3 className={styles.comparisonTitle}>Disconnected AI Tools</h3>
                <div className={styles.comparisonList}>
                  {disconnectedItems.map((item, index) => (
                    <motion.div
                      key={item}
                      className={`${styles.comparisonItem} ${styles.comparisonItemMuted}`}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.74, delay: index * 0.05, ease: easeOut }}
                    >
                      <span className={styles.comparisonBullet} aria-hidden="true" />
                      <span>{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Reveal>

            <div className={styles.connectorColumn} aria-hidden="true">
              <motion.span
                className={styles.connectorCore}
                initial={shouldReduceMotion ? false : { opacity: 0, scaleY: 0.7 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, scaleY: 1 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 1.05, ease: easeOut }}
              />
              {Array.from({ length: 6 }).map((_, index) => (
                <motion.span
                  key={index}
                  className={`${styles.connectorLine} ${styles[`connectorLine${index + 1}` as keyof typeof styles]}`}
                  initial={shouldReduceMotion ? false : { opacity: 0, scaleX: 0.72 }}
                  whileInView={shouldReduceMotion ? undefined : { opacity: 1, scaleX: 1 }}
                  viewport={{ once: true, amount: 0.45 }}
                  transition={{ duration: 0.82, delay: 0.18 + index * 0.09, ease: easeOut }}
                />
              ))}
            </div>

            <Reveal className={styles.comparisonColumn} delay={0.08}>
              <div className={`${styles.comparisonPanel} ${styles.comparisonPanelActive}`}>
                <h3 className={styles.comparisonTitle}>Integrated AI Systems</h3>
                <div className={styles.comparisonList}>
                  {integratedItems.map((item, index) => (
                    <motion.div
                      key={item}
                      className={`${styles.comparisonItem} ${styles.comparisonItemActive}`}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 26, scale: 0.96 }}
                      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{ duration: 0.84, delay: 0.22 + index * 0.11, ease: easeOut }}
                    >
                      <span className={styles.comparisonBulletActive} aria-hidden="true" />
                      <span>{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className={styles.section}>
          <SectionHeading
            className={styles.sectionHeader}
            eyebrow="APPROACH"
            titleLines={["We integrate AI where it creates", "measurable operational value."]}
          />

          <motion.div
            className={styles.timeline}
            variants={sectionStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.18 }}
          >
            {approachSteps.map((step, index) => (
              <motion.article key={step.title} className={styles.timelineStep} variants={fadeUp}>
                <span className={styles.timelineIndex}>{index + 1}</span>
                <div className={styles.timelineBody}>
                  <h3 className={styles.timelineTitle}>{step.title}</h3>
                  <p className={styles.timelineText}>{step.text}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section className={styles.section}>
          <SectionHeading
            className={styles.sectionHeader}
            eyebrow="CAPABILITIES"
            titleLines={["AI capabilities that make", "business systems smarter."]}
          />

          <motion.div
            className={styles.capabilitiesGrid}
            variants={sectionStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.16 }}
          >
            {capabilities.map((item) => (
              <motion.div key={item} className={styles.capability} variants={fadeUp}>
                {item}
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section className={styles.section}>
          <SectionHeading
            className={styles.sectionHeader}
            eyebrow="SYSTEM EXAMPLES"
            titleLines={["AI can sit inside the systems", "your team already uses."]}
          />

          <div className={styles.showcaseGrid}>
            <motion.div style={{ y: showcaseY }}>
              <VisualImage
                label="AI operations command center"
                src="/ai-assistant-dashboard.png"
                alt="AI assistant dashboard interface with analytics and automation panels"
                className={styles.showcaseLarge}
                sizes="(max-width: 1100px) 100vw, 52vw"
              />
            </motion.div>
            <div className={styles.showcaseStack}>
              <motion.div style={{ y: showcaseYAlt }}>
                <VisualImage
                  label="AI assistant inside dashboard"
                  src="/workflow-visual.png"
                  alt="Workflow intelligence dashboard showing connected automation paths and business charts"
                  className={styles.showcaseSmall}
                  sizes="(max-width: 1100px) 100vw, 34vw"
                />
              </motion.div>
              <motion.div style={{ y: showcaseY }}>
                <VisualImage
                  label="Automated document processing"
                  src="/document-intelligence-visual.png"
                  alt="Document intelligence visual showing files transformed into structured business outputs"
                  className={styles.showcaseSmall}
                  sizes="(max-width: 1100px) 100vw, 34vw"
                />
              </motion.div>
            </div>
            <motion.div className={styles.showcaseWideWrap} style={{ y: showcaseYAlt }}>
              <VisualImage
                label="Workflow automation timeline"
                src="/automation-timeline-visual.png"
                alt="Automation timeline visual with connected workflow steps and glowing approval paths"
                className={styles.showcaseWide}
                sizes="100vw"
              />
            </motion.div>
          </div>
        </section>

        <section className={styles.section}>
          <SectionHeading className={styles.sectionHeader} titleLines={["Built With Modern AI Infrastructure"]} />

          <motion.div
            className={styles.stackGrid}
            variants={sectionStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {infrastructure.map((item) => (
              <motion.span key={item} className={styles.stackPill} variants={fadeUp}>
                {item}
              </motion.span>
            ))}
          </motion.div>
        </section>

        <section className={styles.section}>
          <SectionHeading
            className={styles.sectionHeader}
            eyebrow="VALUE"
            titleLines={["Built to reduce manual work and", "increase decision speed."]}
          />

          <motion.div
            className={styles.valueGrid}
            variants={sectionStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.18 }}
          >
            {values.map((value) => (
              <motion.article key={value.title} className={styles.valueCard} variants={fadeUp}>
                <h3 className={styles.valueTitle}>{value.title}</h3>
                <p className={styles.valueText}>{value.text}</p>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section className={styles.section}>
          {shouldReduceMotion ? (
            <div className={styles.ctaSection}>
              <div className={styles.ctaBody}>
                <span className={styles.sectionLabel}>NEXT STEP</span>
                <h2 className={styles.sectionTitle}>
                  <span className={styles.titleLine}>Ready to Integrate AI Into Your Business?</span>
                </h2>
                <p className={styles.sectionText}>
                  Let&apos;s identify the workflows, tools, and decisions where AI can create immediate value for your team.
                </p>
                <div className={styles.heroActions}>
                  <Link href="/start-a-project" className={styles.primaryButton}>
                    Start AI Project
                  </Link>
                  <Link href="/contact" className={styles.secondaryButton}>
                    Contact
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <motion.div
              className={styles.ctaSection}
              initial={{ opacity: 0, scale: 0.96, y: 26 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.32 }}
              transition={{ duration: 0.98, ease: easeOut }}
            >
              <motion.div
                className={styles.ctaBody}
                variants={sectionStagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.42 }}
              >
                <motion.span className={styles.sectionLabel} variants={softFade}>
                  NEXT STEP
                </motion.span>
                <h2 className={styles.sectionTitle}>
                  <span className={styles.titleLineWrap}>
                    <motion.span className={styles.titleLine} variants={lineReveal}>
                      Ready to Integrate AI Into Your Business?
                    </motion.span>
                  </span>
                </h2>
                <motion.p className={styles.sectionText} variants={softFade}>
                  Let&apos;s identify the workflows, tools, and decisions where AI can create immediate value for your team.
                </motion.p>
                <motion.div className={styles.heroActions} variants={fadeUp}>
                  <Link href="/start-a-project" className={styles.primaryButton}>
                    Start AI Project
                  </Link>
                  <Link href="/contact" className={styles.secondaryButton}>
                    Contact
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </section>

        <section className={styles.section}>
          <SectionHeading
            className={styles.sectionHeader}
            eyebrow="RELATED SERVICES"
            titleLines={["Adjacent capabilities for teams building", "intelligent digital products."]}
          />

          <motion.div
            className={styles.relatedGrid}
            variants={sectionStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.18 }}
          >
            {relatedServices.map((service) => (
              <motion.div key={service.title} variants={fadeUp}>
                <Link href={service.href} className={styles.relatedCard}>
                  <h3 className={styles.relatedTitle}>{service.title}</h3>
                  <p className={styles.relatedText}>{service.description}</p>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </section>
      </div>
    </main>
  );
}
