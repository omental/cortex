"use client";

import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";

import { HomeHeader } from "@/components/home/home-header";

import styles from "@/components/public/services/websites-page.module.css";

const trustItems = [
  "Business Websites",
  "Landing Pages",
  "Corporate Websites",
  "Portfolio Sites",
  "CMS Websites",
  "Conversion Strategy",
];

const buildCards = [
  {
    title: "Business Websites",
    description:
      "Professional websites that clearly explain your company, services, credibility, and value.",
  },
  {
    title: "Landing Pages",
    description:
      "Focused pages designed for campaigns, lead generation, product launches, and conversion.",
  },
  {
    title: "CMS Websites",
    description:
      "Editable websites built with structured content, reusable sections, and clean admin workflows.",
  },
  {
    title: "Brand & Portfolio Sites",
    description:
      "Visual websites that present your work, story, services, and identity with premium polish.",
  },
];

const weakWebsiteItems = [
  "Slow loading pages",
  "Confusing structure",
  "Generic design",
  "Weak call-to-actions",
  "Poor mobile experience",
  "No conversion strategy",
];

const highPerformanceItems = [
  "Clear visual hierarchy",
  "Fast and responsive",
  "Conversion-focused sections",
  "Strong service messaging",
  "SEO-friendly structure",
  "Built for growth",
];

const approachSteps = [
  {
    title: "Discovery & Positioning",
    text: "We understand your business, audience, offer, competitors, and conversion goals.",
  },
  {
    title: "Content Architecture",
    text: "We plan the page structure, sections, messaging flow, and calls-to-action before design starts.",
  },
  {
    title: "Visual Design System",
    text: "We create a premium interface with consistent typography, spacing, colors, cards, and reusable sections.",
  },
  {
    title: "Development & CMS Setup",
    text: "We build responsive pages, reusable components, clean content management, and optimized frontend structure.",
  },
  {
    title: "Optimization & Launch",
    text: "We test speed, responsiveness, SEO basics, accessibility, forms, analytics, and launch readiness.",
  },
];

const capabilities = [
  "Responsive Design",
  "Landing Pages",
  "CMS Setup",
  "SEO Structure",
  "Speed Optimization",
  "Conversion Sections",
  "Contact Forms",
  "Blog System",
  "Service Pages",
  "Portfolio Pages",
  "Analytics Setup",
  "Accessibility Basics",
  "Design Systems",
  "Reusable Components",
];

const infrastructure = [
  "Next.js",
  "React",
  "WordPress",
  "Headless CMS",
  "Tailwind CSS",
  "Framer Motion",
  "SEO Metadata",
  "Performance Optimization",
  "Analytics",
  "Forms",
  "Reusable Components",
  "Secure Deployment",
];

const values = [
  {
    title: "Clear Messaging",
    text: "Visitors understand what you offer, who it is for, and why they should trust you.",
  },
  {
    title: "Faster User Experience",
    text: "Pages load quickly and feel smooth across desktop, tablet, and mobile.",
  },
  {
    title: "Better Lead Generation",
    text: "Strategic sections and CTAs guide visitors toward inquiries, bookings, or purchases.",
  },
  {
    title: "Stronger Brand Perception",
    text: "Premium visuals help your business feel more credible, modern, and trustworthy.",
  },
  {
    title: "Easy Future Growth",
    text: "Reusable sections and CMS structure make it easier to add pages, content, and campaigns later.",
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
    title: "Apps",
    description:
      "Mobile applications designed to integrate seamlessly with business systems and users.",
    href: "/services/apps" as Route,
  },
];

const connectorLineStyles = [
  { top: "18%", rotate: "-18deg" },
  { top: "31%", rotate: "-9deg" },
  { top: "44%", rotate: "-2deg" },
  { top: "57%", rotate: "3deg" },
  { top: "70%", rotate: "10deg" },
  { top: "83%", rotate: "18deg" },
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

export function WebsitesPage() {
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
              Websites
            </motion.span>
            <h1 className={styles.headline}>
              {["Websites Built for", "Clarity, Speed,", "and Conversion."].map((line) => (
                <span key={line} className={styles.titleLineWrap}>
                  <motion.span className={styles.titleLine} variants={lineReveal}>
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.p className={styles.supporting} variants={fadeUp}>
              We design and build modern websites that communicate clearly, load fast, and guide visitors toward
              action.
            </motion.p>

            <motion.div className={styles.heroActions} variants={fadeUp}>
              <Link href="/start-a-project" className={styles.primaryButton}>
                Start Website Project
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
                label="Premium website mockup"
                src="/websites-hero-section.png"
                alt="Premium website mockup showing desktop and mobile responsive website screens"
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
                label="Premium website mockup"
                src="/websites-hero-section.png"
                alt="Premium website mockup showing desktop and mobile responsive website screens"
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
            titleLines={["Websites designed to look premium", "and perform in the real world."]}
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
              label="Website structure visual"
              src="/websites-what-we-build.png"
              alt="Abstract visual showing premium website sections and reusable layout blocks"
              className={styles.sectionVisualCard}
              sizes="100vw"
            />
          </Reveal>
        </section>

        <section className={styles.section}>
          <SectionHeading
            className={styles.sectionHeader}
            eyebrow="FROM STATIC TO STRATEGIC"
            titleLines={["A website should not just exist.", "It should guide, explain, and convert."]}
          />

          <div className={styles.comparisonShell}>
            <Reveal className={styles.comparisonColumn}>
              <div className={`${styles.comparisonPanel} ${styles.comparisonPanelMuted}`}>
                <h3 className={styles.comparisonTitle}>Weak Websites</h3>
                <div className={styles.comparisonList}>
                  {weakWebsiteItems.map((item, index) => (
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
              {connectorLineStyles.map((line, index) => (
                <motion.span
                  key={line.top}
                  className={styles.connectorLine}
                  style={{ top: line.top, rotate: line.rotate }}
                  initial={shouldReduceMotion ? false : { opacity: 0, scaleX: 0.72, x: -8 }}
                  whileInView={shouldReduceMotion ? undefined : { opacity: 1, scaleX: 1, x: 6 }}
                  viewport={{ once: true, amount: 0.45 }}
                  transition={{ duration: 0.82, delay: 0.18 + index * 0.09, ease: easeOut }}
                />
              ))}
            </div>

            <Reveal className={styles.comparisonColumn} delay={0.08}>
              <div className={`${styles.comparisonPanel} ${styles.comparisonPanelActive}`}>
                <h3 className={styles.comparisonTitle}>High-Performance Websites</h3>
                <div className={styles.comparisonList}>
                  {highPerformanceItems.map((item, index) => (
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
              label="Website performance transformation"
              src="/websites-comparison-visual.png"
              alt="Visual showing a fragmented website system transforming into a high-performance digital dashboard"
              className={styles.comparisonVisualCard}
              sizes="100vw"
            />
          </Reveal>
        </section>

        <section className={styles.section}>
          <SectionHeading
            className={styles.sectionHeader}
            eyebrow="APPROACH"
            titleLines={["We build websites with strategy", "before visuals."]}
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
              label="Website process system"
              src="/websites-approach-visual.png"
              alt="Process visual showing connected stages of website strategy, design, development, testing, and launch"
              className={styles.sectionVisualCard}
              sizes="100vw"
            />
          </Reveal>
        </section>

        <section className={styles.section}>
          <SectionHeading
            className={styles.sectionHeader}
            eyebrow="CAPABILITIES"
            titleLines={["Website capabilities that support", "real business growth."]}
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
                label="Capability system visual"
                src="/websites-capabilities-visual.png"
                alt="Subtle visual showing glowing web interface modules and reusable design system components"
                className={styles.capabilitiesVisualCard}
                sizes="(max-width: 1100px) 100vw, 36vw"
              />
            </Reveal>
          </div>
        </section>

        <section className={styles.section}>
          <SectionHeading
            className={styles.sectionHeader}
            eyebrow="WEBSITE SYSTEMS"
            titleLines={["A premium website is built from", "clear, reusable sections."]}
          />

          <div className={styles.showcaseGrid}>
            <motion.div style={{ y: showcaseY }}>
              <VisualImage
                label="Homepage hero and service sections"
                src="/websites-showcase-large.png"
                alt="Homepage-style website showcase on desktop and tablet screens"
                className={styles.showcaseLarge}
                sizes="(max-width: 1100px) 100vw, 52vw"
              />
            </motion.div>
            <div className={styles.showcaseStack}>
              <motion.div style={{ y: showcaseYAlt }}>
                <VisualImage
                  label="Mobile responsive layout"
                  src="/websites-showcase-mobile.png"
                  alt="Responsive website layout displayed across tablet and mobile devices"
                  className={styles.showcaseSmall}
                  sizes="(max-width: 1100px) 100vw, 34vw"
                />
              </motion.div>
              <motion.div style={{ y: showcaseY }}>
                <VisualImage
                  label="Conversion CTA section"
                  src="/websites-showcase-cta.png"
                  alt="Conversion-focused call-to-action section with glowing contact form and trust elements"
                  className={styles.showcaseSmall}
                  sizes="(max-width: 1100px) 100vw, 34vw"
                />
              </motion.div>
            </div>
            <motion.div className={styles.showcaseWideWrap} style={{ y: showcaseYAlt }}>
              <VisualImage
                label="CMS content structure"
                src="/websites-showcase-cms.png"
                alt="CMS content structure interface with editable website sections and content controls"
                className={styles.showcaseWide}
                sizes="100vw"
              />
            </motion.div>
          </div>
        </section>

        <section className={styles.section}>
          <SectionHeading className={styles.sectionHeader} titleLines={["Built With Modern Web Infrastructure"]} />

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
              label="Web infrastructure visual"
              src="/websites-infrastructure-visual.png"
              alt="Network visual showing APIs, CMS, databases, and websites connected through modern web infrastructure"
              className={styles.sectionVisualCard}
              sizes="100vw"
            />
          </Reveal>
        </section>

        <section className={styles.section}>
          <SectionHeading
            className={styles.sectionHeader}
            eyebrow="VALUE"
            titleLines={["Built to make your business easier", "to understand and easier to choose."]}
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
        </section>

        <section className={styles.section}>
          {shouldReduceMotion ? (
            <div className={styles.ctaSection}>
              <div className={styles.ctaBody}>
                <span className={styles.sectionLabel}>NEXT STEP</span>
                <h2 className={styles.sectionTitle}>
                  <span className={styles.titleLine}>Ready to Build a Website That Actually Works?</span>
                </h2>
                <p className={styles.sectionText}>
                  Let&apos;s turn your business, services, and message into a fast, modern, conversion-focused website.
                </p>
                <div className={styles.heroActions}>
                  <Link href="/start-a-project" className={styles.primaryButton}>
                    Start Website Project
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
                      Ready to Build a Website That Actually Works?
                    </motion.span>
                  </span>
                </h2>
                <motion.p className={styles.sectionText} variants={softFade}>
                  Let&apos;s turn your business, services, and message into a fast, modern, conversion-focused website.
                </motion.p>
                <motion.div className={styles.heroActions} variants={fadeUp}>
                  <Link href="/start-a-project" className={styles.primaryButton}>
                    Start Website Project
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
            titleLines={["Adjacent capabilities for teams building", "complete digital products."]}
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
