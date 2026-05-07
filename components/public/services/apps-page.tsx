"use client";

import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";

import { HomeHeader } from "@/components/home/home-header";

import styles from "@/components/public/services/apps-page.module.css";

const trustItems = [
  "Mobile Apps",
  "Cross-Platform Apps",
  "Business Apps",
  "Client Portals",
  "Internal Tools",
  "API Integration",
];

const buildCards = [
  {
    title: "Business Mobile Apps",
    description:
      "Mobile applications that help companies serve customers, manage workflows, and extend services beyond the browser.",
  },
  {
    title: "Client & Customer Portals",
    description:
      "Secure app experiences for customers, members, clients, or partners to access services, updates, documents, and communication.",
  },
  {
    title: "Internal Team Apps",
    description:
      "Operational apps for teams to manage tasks, requests, approvals, field work, reporting, and daily business processes.",
  },
  {
    title: "Connected Product Apps",
    description:
      "Apps that connect with SaaS platforms, dashboards, APIs, CRMs, payment systems, and backend infrastructure.",
  },
];

const basicAppItems = [
  "Isolated screens",
  "Poor backend connection",
  "Manual updates",
  "Weak user flow",
  "Limited business value",
  "Hard to scale",
];

const connectedAppItems = [
  "Integrated with APIs",
  "Connected to dashboards",
  "Smooth user journeys",
  "Real-time data sync",
  "Secure user access",
  "Built for growth",
];

const approachSteps = [
  {
    title: "Product & Workflow Discovery",
    text: "We define the app purpose, users, business goals, required workflows, and connected systems.",
  },
  {
    title: "UX Flow Planning",
    text: "We map screens, actions, navigation, onboarding, user roles, and important interaction flows.",
  },
  {
    title: "Interface Design System",
    text: "We design clean mobile interfaces with reusable components, clear hierarchy, and smooth user experience.",
  },
  {
    title: "App Development & Integration",
    text: "We build the app and connect it with APIs, dashboards, databases, authentication, payments, and business tools.",
  },
  {
    title: "Testing, Launch & Iteration",
    text: "We test usability, performance, responsiveness, security, and improve the app after real user feedback.",
  },
];

const capabilities = [
  "Cross-Platform Apps",
  "Mobile UI Design",
  "User Authentication",
  "Role-Based Access",
  "Push Notifications",
  "API Integration",
  "Dashboard Sync",
  "Payment Integration",
  "Client Portals",
  "Booking Flows",
  "Form Workflows",
  "File Uploads",
  "Real-Time Updates",
  "Analytics Tracking",
  "Offline-Friendly Flows",
  "App Store Preparation",
];

const infrastructure = [
  "React Native",
  "Expo",
  "Flutter Ready",
  "Next.js Backend",
  "REST APIs",
  "Authentication",
  "Databases",
  "Push Notifications",
  "Payment APIs",
  "Cloud Storage",
  "Analytics",
  "Secure Deployment",
  "App Store Readiness",
  "Scalable Architecture",
];

const values = [
  {
    title: "Better User Access",
    text: "Give users a direct and convenient way to access your services from their mobile devices.",
  },
  {
    title: "Stronger Engagement",
    text: "Use smooth flows, notifications, and mobile-first experiences to keep users connected.",
  },
  {
    title: "Connected Operations",
    text: "Sync app activity with dashboards, CRMs, admin panels, and backend systems.",
  },
  {
    title: "Faster Workflows",
    text: "Reduce manual communication and make important actions available directly inside the app.",
  },
  {
    title: "Scalable Product Foundation",
    text: "Build an app foundation that can grow with features, users, systems, and business needs.",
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
    title: "AI Integration",
    description:
      "Practical AI and intelligent automation integrated into systems to improve workflows and decision-making.",
    href: "/services/ai-integration" as Route,
  },
  {
    title: "Websites",
    description: "Modern, high-performance websites focused on clarity, speed, and conversion.",
    href: "/services/websites" as Route,
  },
];

const connectorNodes = [
  { label: "Users", className: styles.connectorNodeUsers },
  { label: "Mobile App", className: styles.connectorNodeApp },
  { label: "API Layer", className: styles.connectorNodeApi },
  { label: "Dashboard", className: styles.connectorNodeDashboard },
  { label: "Backend", className: styles.connectorNodeBackend },
];

const connectorLines = [
  styles.connectorRouteUsers,
  styles.connectorRouteTop,
  styles.connectorRouteMiddle,
  styles.connectorRouteLower,
  styles.connectorRouteBottom,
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

export function AppsPage() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const heroGlowY = useTransform(scrollYProgress, [0, 0.35], shouldReduceMotion ? [0, 0] : [0, -60]);
  const pageGlowScale = useTransform(scrollYProgress, [0, 0.45], shouldReduceMotion ? [1, 1] : [1, 1.14]);
  const heroVisualY = useTransform(scrollYProgress, [0, 0.35], shouldReduceMotion ? [0, 0] : [0, -22]);
  const showcaseY = useTransform(scrollYProgress, [0.12, 0.75], shouldReduceMotion ? [0, 0] : [0, -24]);
  const showcaseYAlt = useTransform(scrollYProgress, [0.12, 0.75], shouldReduceMotion ? [0, 0] : [0, -14]);

  return (
    <main className={styles.page}>
      <motion.div className={styles.pageGlow} style={{ y: heroGlowY, scale: pageGlowScale }} aria-hidden="true" />

      <div className={styles.container}>
        <HomeHeader />

        <motion.section className={styles.hero}>
          <motion.div className={styles.heroCopy} variants={heroStagger} initial="hidden" animate="visible">
            <motion.span className={styles.eyebrow} variants={softFade}>
              Apps
            </motion.span>
            <h1 className={styles.headline}>
              {["Mobile Apps Built to", "Connect Users, Systems,", "and Workflows."].map((line) => (
                <span key={line} className={styles.titleLineWrap}>
                  <motion.span className={styles.titleLine} variants={lineReveal}>
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.p className={styles.supporting} variants={fadeUp}>
              We design and build modern mobile applications that feel smooth for users, connect with business
              systems, and support real operational workflows.
            </motion.p>

            <motion.div className={styles.heroActions} variants={fadeUp}>
              <Link href="/start-a-project" className={styles.primaryButton}>
                Start App Project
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
                label="Connected mobile app interface"
                src="/apps-hero-section.png"
                alt="Mobile app hero visual showing connected app interfaces across multiple devices"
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
              style={{ y: heroVisualY }}
            >
              <motion.div className={styles.heroVisualAura} style={{ y: heroGlowY }} aria-hidden="true" />
              <VisualImage
                label="Connected mobile app interface"
                src="/apps-hero-section.png"
                alt="Mobile app hero visual showing connected app interfaces across multiple devices"
                className={styles.heroVisualCard}
                sizes="(max-width: 1100px) 100vw, 48vw"
              />
            </motion.div>
          )}
        </motion.section>

        <Reveal className={styles.trustStrip} delay={0.1}>
          {trustItems.map((item) => (
            <div key={item} className={styles.trustItem}>
              {item}
            </div>
          ))}
        </Reveal>

        <motion.section className={styles.section}>
          <SectionHeading
            className={styles.sectionHeader}
            eyebrow="WHAT WE BUILD"
            titleLines={["Apps designed for real users and", "real business operations."]}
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

          <Reveal className={styles.sectionVisualWrap} delay={0.08}>
            <VisualImage
              label="What we build visual"
              src="/apps-what-we-build.png"
              alt="App product visual showing different kinds of business and customer app experiences"
              className={styles.sectionVisualCard}
              sizes="100vw"
            />
          </Reveal>
        </motion.section>

        <motion.section className={styles.section}>
          <SectionHeading
            className={styles.sectionHeader}
            eyebrow="FROM APP TO ECOSYSTEM"
            titleLines={["A great app is not isolated.", "It connects people, data, and systems."]}
          />

          <div className={styles.comparisonShell}>
            <Reveal className={styles.comparisonColumn}>
              <div className={`${styles.comparisonPanel} ${styles.comparisonPanelMuted}`}>
                <h3 className={styles.comparisonTitle}>Basic Apps</h3>
                <div className={styles.comparisonList}>
                  {basicAppItems.map((item, index) => (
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
              <motion.div
                className={styles.connectorMap}
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.38 }}
                transition={{ duration: 0.9, ease: easeOut }}
              >
                {connectorLines.map((lineClass, index) => (
                  <motion.span
                    key={lineClass}
                    className={`${styles.connectorRoute} ${lineClass}`}
                    initial={shouldReduceMotion ? false : { opacity: 0, scaleX: 0.7 }}
                    whileInView={shouldReduceMotion ? undefined : { opacity: 1, scaleX: 1 }}
                    viewport={{ once: true, amount: 0.45 }}
                    transition={{ duration: 0.82, delay: 0.16 + index * 0.08, ease: easeOut }}
                  />
                ))}
                {connectorNodes.map((node, index) => (
                  <motion.div
                    key={node.label}
                    className={`${styles.connectorNode} ${node.className}`}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.92 }}
                    whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.45 }}
                    transition={{ duration: 0.82, delay: 0.2 + index * 0.09, ease: easeOut }}
                  >
                    <span className={styles.connectorNodeDot} />
                    <span className={styles.connectorNodeLabel}>{node.label}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <Reveal className={styles.comparisonColumn} delay={0.08}>
              <div className={`${styles.comparisonPanel} ${styles.comparisonPanelActive}`}>
                <h3 className={styles.comparisonTitle}>Connected Apps</h3>
                <div className={styles.comparisonList}>
                  {connectedAppItems.map((item, index) => (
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

          <Reveal className={styles.comparisonVisualWrap} delay={0.12}>
            <VisualImage
              label="Connected app ecosystem"
              src="/apps-comparison-visual.png"
              alt="Visual comparing isolated basic apps with connected apps that integrate with data, systems, and workflows"
              className={styles.comparisonVisualCard}
              sizes="100vw"
            />
          </Reveal>
        </motion.section>

        <motion.section className={styles.section}>
          <SectionHeading
            className={styles.sectionHeader}
            eyebrow="APPROACH"
            titleLines={["We build apps around the user journey", "and the system behind it."]}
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

          <Reveal className={styles.sectionVisualWrap} delay={0.08}>
            <VisualImage
              label="App development approach"
              src="/apps-approach-visual.png"
              alt="Process visual showing app discovery, design, development, testing, and deployment stages"
              className={styles.sectionVisualCard}
              sizes="100vw"
            />
          </Reveal>
        </motion.section>

        <motion.section className={styles.section}>
          <SectionHeading
            className={styles.sectionHeader}
            eyebrow="CAPABILITIES"
            titleLines={["App capabilities that support users", "and operations."]}
          />

          <div className={styles.capabilitiesLayout}>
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

            <Reveal className={styles.capabilitiesVisualWrap} delay={0.08}>
              <VisualImage
                label="App capability modules"
                src="/apps-capabilities-visual.png"
                alt="App capability visual showing modular interface components and connected user features"
                className={styles.capabilitiesVisualCard}
                sizes="(max-width: 1100px) 100vw, 36vw"
              />
            </Reveal>
          </div>
        </motion.section>

        <motion.section className={styles.section}>
          <SectionHeading
            className={styles.sectionHeader}
            eyebrow="APP SYSTEMS"
            titleLines={["Modern apps work best when every", "screen connects to a larger system."]}
          />

          <div className={styles.showcaseGrid}>
            <motion.div style={{ y: showcaseY }}>
              <VisualImage
                label="Main mobile app dashboard"
                src="/apps-showcase-main-mobile.png"
                alt="Main mobile app interface visual with connected dashboard modules"
                className={styles.showcaseLarge}
                sizes="(max-width: 1100px) 100vw, 52vw"
              />
            </motion.div>
            <div className={styles.showcaseStack}>
              <motion.div style={{ y: showcaseYAlt }}>
                <VisualImage
                  label="Onboarding and app flow"
                  src="/apps-showcase-user-flow.png"
                  alt="User flow visual showing connected mobile screens and app onboarding journey"
                  className={styles.showcaseSmall}
                  sizes="(max-width: 1100px) 100vw, 34vw"
                />
              </motion.div>
              <motion.div style={{ y: showcaseY }}>
                <VisualImage
                  label="App connected to backend dashboard"
                  src="/apps-showcase-backend-integration.png"
                  alt="App and backend integration visual showing mobile screens connected to dashboards, APIs, and services"
                  className={styles.showcaseSmall}
                  sizes="(max-width: 1100px) 100vw, 34vw"
                />
              </motion.div>
            </div>
            <motion.div className={styles.showcaseWideWrap} style={{ y: showcaseYAlt }}>
              <VisualImage
                label="Multi-device app ecosystem"
                src="/apps-showcase-multi-device-ecosystem.png"
                alt="Multi-device app ecosystem visual spanning phone, tablet, and desktop experiences"
                className={styles.showcaseWide}
                sizes="100vw"
              />
            </motion.div>
          </div>
        </motion.section>

        <motion.section className={styles.section}>
          <SectionHeading className={styles.sectionHeader} titleLines={["Built With Modern App Infrastructure"]} />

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

          <Reveal className={styles.sectionVisualWrap} delay={0.08}>
            <VisualImage
              label="App infrastructure visual"
              src="/apps-infrastructure-visual.png"
              alt="Infrastructure visual showing app architecture, devices, services, and connected backend systems"
              className={styles.sectionVisualCard}
              sizes="100vw"
            />
          </Reveal>
        </motion.section>

        <motion.section className={styles.section}>
          <SectionHeading
            className={styles.sectionHeader}
            eyebrow="VALUE"
            titleLines={["Built to improve access, engagement,", "and business operations."]}
          />

          <div className={styles.valueStage}>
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
          </div>
        </motion.section>

        <motion.section className={styles.section}>
          {shouldReduceMotion ? (
            <div className={styles.ctaSection}>
              <div className={styles.ctaLayout}>
                <div className={styles.ctaBody}>
                  <span className={styles.sectionLabel}>NEXT STEP</span>
                  <h2 className={styles.sectionTitle}>
                    <span className={styles.titleLine}>Ready to Build an App That Connects Everything?</span>
                  </h2>
                  <p className={styles.sectionText}>
                    Let&apos;s design a mobile experience that works for your users and connects smoothly with your
                    business systems.
                  </p>
                  <div className={styles.heroActions}>
                    <Link href="/start-a-project" className={styles.primaryButton}>
                      Start App Project
                    </Link>
                    <Link href="/contact" className={styles.secondaryButton}>
                      Contact
                    </Link>
                  </div>
                </div>

                <VisualImage
                  label="Next step app preview"
                  src="/apps-cta-section.png"
                  alt="App call to action visual showing connected product interfaces ready for launch"
                  className={styles.ctaVisualCard}
                  sizes="(max-width: 1100px) 100vw, 34vw"
                />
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
                className={styles.ctaLayout}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.42 }}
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
                        Ready to Build an App That Connects Everything?
                      </motion.span>
                    </span>
                  </h2>
                  <motion.p className={styles.sectionText} variants={softFade}>
                    Let&apos;s design a mobile experience that works for your users and connects smoothly with your
                    business systems.
                  </motion.p>
                  <motion.div className={styles.heroActions} variants={fadeUp}>
                    <Link href="/start-a-project" className={styles.primaryButton}>
                      Start App Project
                    </Link>
                    <Link href="/contact" className={styles.secondaryButton}>
                      Contact
                    </Link>
                  </motion.div>
                </motion.div>

                <motion.div variants={imageShellReveal}>
                  <VisualImage
                    label="Next step app preview"
                    src="/apps-cta-section.png"
                    alt="App call to action visual showing connected product interfaces ready for launch"
                    className={styles.ctaVisualCard}
                    sizes="(max-width: 1100px) 100vw, 34vw"
                  />
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </motion.section>

        <motion.section className={styles.section}>
          <SectionHeading
            className={styles.sectionHeader}
            eyebrow="RELATED SERVICES"
            titleLines={["Adjacent capabilities for complete", "digital products."]}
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
        </motion.section>
      </div>
    </main>
  );
}
