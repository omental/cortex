"use client";

import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionStyle,
  type Variants,
} from "framer-motion";
import {
  ArrowRight,
  Bot,
  Boxes,
  ChartSpline,
  LayoutPanelTop,
  Network,
  Rocket,
  Smartphone,
} from "lucide-react";
import { useRef } from "react";

import { HomeHeader } from "@/components/home/home-header";

import styles from "@/components/public/services/services-overview-page.module.css";

const heroTags = [
  "SaaS Platforms",
  "AI Integration",
  "Websites",
  "Apps",
  "Automation",
  "Digital Products",
];

const services = [
  {
    title: "SaaS Platforms",
    description:
      "Scalable SaaS products built for real business operations, reliability, and long-term growth.",
    href: "/services/saas-platforms" as Route,
    Icon: Boxes,
    bullets: [
      "Multi-tenant architecture",
      "Dashboards and admin panels",
      "Billing and subscriptions",
      "Role-based access",
      "Scalable backend systems",
    ],
    imageSrc: "/services-grid-saas-platforms.png",
    imageAlt: "SaaS platforms service visual",
  },
  {
    title: "AI Integration",
    description:
      "Practical AI and intelligent automation integrated into systems to improve workflows and decision-making.",
    href: "/services/ai-integration" as Route,
    Icon: Bot,
    bullets: [
      "AI assistants",
      "Workflow automation",
      "RAG and document intelligence",
      "Smart dashboards",
      "Decision support",
    ],
    imageSrc: "/services-grid-ai-integration.png",
    imageAlt: "AI integration service visual",
  },
  {
    title: "Websites",
    description:
      "Modern, high-performance websites focused on clarity, speed, and conversion.",
    href: "/services/websites" as Route,
    Icon: LayoutPanelTop,
    bullets: [
      "Business websites",
      "Landing pages",
      "CMS structure",
      "SEO-ready pages",
      "Conversion-focused sections",
    ],
    imageSrc: "/services-grid-websites.png",
    imageAlt: "Websites service visual",
  },
  {
    title: "Apps",
    description:
      "Mobile applications designed to integrate seamlessly with business systems and users.",
    href: "/services/apps" as Route,
    Icon: Smartphone,
    bullets: [
      "Mobile app interfaces",
      "Client portals",
      "API integrations",
      "Push notifications",
      "Cross-platform product flows",
    ],
    imageSrc: "/services-grid-apps.png",
    imageAlt: "Apps service visual",
  },
];

const processSteps = [
  {
    title: "Discover",
    text: "We understand your business, users, goals, and current workflow.",
    Icon: ChartSpline,
  },
  {
    title: "Plan",
    text: "We shape the right digital solution, architecture, features, and roadmap.",
    Icon: Network,
  },
  {
    title: "Design",
    text: "We create clean interfaces, strong visual hierarchy, and reusable design systems.",
    Icon: LayoutPanelTop,
  },
  {
    title: "Build",
    text: "We develop scalable frontend, backend, database, automation, and integrations.",
    Icon: Boxes,
  },
  {
    title: "Launch & Improve",
    text: "We test, deploy, monitor, and improve based on real usage.",
    Icon: Rocket,
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};


export function ServicesOverviewPage() {
  const shouldReduceMotion = useReducedMotion();
  const heroVisualRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroVisualRef,
    offset: ["start end", "end start"],
  });

  const translateY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [22, -22]);
  const rotate = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-1.25, 1.25]);

  const heroVisualStyle: MotionStyle = shouldReduceMotion
    ? {}
    : {
        y: translateY,
        rotate,
      };

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <HomeHeader active="services" />

        <section className={styles.hero}>
          <motion.div
            className={styles.heroCopy}
            initial={shouldReduceMotion ? false : "hidden"}
            animate={shouldReduceMotion ? undefined : "visible"}
            variants={containerVariants}
          >
            <motion.span className={styles.eyebrow} variants={cardVariants}>
              Services
            </motion.span>

            <h1 className={styles.headlineWrap}>
              {["Digital Products Built", "for Real Business Growth."].map((line) => (
                <motion.span key={line} className={styles.headlineLine} variants={cardVariants}>
                  <span className={styles.headline}>{line}</span>
                </motion.span>
              ))}
            </h1>

            <motion.p className={styles.supporting} variants={cardVariants}>
              From SaaS platforms and AI automation to websites and mobile apps, we design
              and build digital systems that help businesses operate, scale, and serve users
              better.
            </motion.p>

            <motion.div className={styles.heroActions} variants={cardVariants}>
              <Link href="/services#services-grid" className={styles.primaryButton}>
                Explore Services
              </Link>
              <Link href="/contact" className={styles.secondaryButton}>
                Contact
              </Link>
            </motion.div>

            <motion.div className={styles.tagRow} variants={containerVariants}>
              {heroTags.map((tag) => (
                <motion.span key={tag} className={styles.tag} variants={cardVariants}>
                  {tag}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            ref={heroVisualRef}
            className={styles.heroVisualWrap}
            style={heroVisualStyle}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 36, scale: 0.97 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
          >
            <div className={styles.heroVisualAura} aria-hidden="true" />
            <div className={styles.heroVisualCard}>
              <Image
                src="/services-hero-section.png"
                alt="Services ecosystem overview visual"
                fill
                priority
                className={styles.sectionImage}
              />
            </div>
          </motion.div>
        </section>

        <section id="services-grid" className={styles.section}>
          <motion.div
            className={styles.sectionHeader}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.sectionLabel}>What We Do</span>
            <h2 className={styles.sectionTitle}>
              Four focused services. One connected digital product approach.
            </h2>
          </motion.div>

          <motion.div
            className={styles.servicesGrid}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView={shouldReduceMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.12 }}
            variants={containerVariants}
          >
            {services.map(({ title, description, href, bullets, Icon, imageSrc, imageAlt }) => (
              <motion.article key={title} className={styles.serviceCard} variants={cardVariants}>
                <div className={styles.serviceCardContent}>
                  <span className={styles.serviceIcon}>
                    <Icon size={20} strokeWidth={1.9} />
                  </span>
                  <h3 className={styles.serviceTitle}>{title}</h3>
                  <p className={styles.serviceDescription}>{description}</p>
                  <ul className={styles.featureList}>
                    {bullets.map((bullet) => (
                      <li key={bullet} className={styles.featureItem}>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  <Link href={href} className={styles.learnMoreLink}>
                    Learn More
                    <ArrowRight size={16} strokeWidth={1.9} />
                  </Link>
                </div>

                <div className={styles.serviceCardVisualWrap}>
                  <div className={styles.serviceVisual}>
                    <Image src={imageSrc} alt={imageAlt} fill className={styles.sectionImage} />
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section className={styles.section}>
          <motion.div
            className={styles.sectionHeader}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.sectionLabel}>Connected Systems</span>
            <h2 className={styles.sectionTitle}>
              We do not build isolated pages. We build connected systems.
            </h2>
          </motion.div>

          <motion.div
            className={styles.connectedPanel}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView={shouldReduceMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.16 }}
            variants={containerVariants}
          >
            <motion.div className={styles.connectedIntro} variants={cardVariants}>
              <span className={styles.connectedCenterBadge}>API + Data + Dashboards</span>
              <p className={styles.connectedCenterText}>
                Websites attract users, SaaS runs operations, AI accelerates workflows, and
                apps extend access across touchpoints through one connected product stack.
              </p>
            </motion.div>

            <motion.div className={styles.connectedVisual} variants={cardVariants}>
              <Image
                src="/services-connected-approach.png"
                alt="Connected services approach visual"
                fill
                className={styles.sectionImage}
              />
            </motion.div>
          </motion.div>
        </section>

        <section className={styles.section}>
          <motion.div
            className={styles.sectionHeader}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.sectionLabel}>Process</span>
            <h2 className={styles.sectionTitle}>A clear path from idea to launch.</h2>
          </motion.div>

          <motion.div
            className={styles.processSectionLayout}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView={shouldReduceMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.12 }}
            variants={containerVariants}
          >
            <motion.div className={styles.processVisual} variants={cardVariants}>
              <Image
                src="/services-process-section.png"
                alt="Service delivery process visual"
                fill
                className={styles.sectionImage}
              />
            </motion.div>

            <div className={styles.processGrid}>
              {processSteps.map(({ title, text, Icon }, index) => (
                <motion.article key={title} className={styles.processCard} variants={cardVariants}>
                  <div className={styles.processTop}>
                    <span className={styles.processIndex}>0{index + 1}</span>
                    <span className={styles.processIcon}>
                      <Icon size={18} strokeWidth={1.9} />
                    </span>
                  </div>
                  <h3 className={styles.processTitle}>{title}</h3>
                  <p className={styles.processText}>{text}</p>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </section>

        <section className={styles.section}>
          <motion.div
            className={styles.ctaPanel}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 28, scale: 0.96 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.ctaGlow} aria-hidden="true" />
            <div className={styles.ctaVisual} aria-hidden="true">
              <Image
                src="/services-cta-section.png"
                alt=""
                fill
                className={styles.sectionImage}
              />
            </div>
            <div className={styles.ctaBody}>
              <span className={styles.sectionLabel}>Ready To Start</span>
              <h2 className={styles.sectionTitle}>Need Help Choosing the Right Service?</h2>
              <p className={styles.sectionText}>
                Tell us what you want to build, and we&apos;ll help you decide whether you
                need a website, SaaS platform, AI integration, app, or phased product roadmap.
              </p>

              <div className={styles.heroActions}>
                <Link href="/contact" className={styles.primaryButton}>
                  Contact
                </Link>
                <Link href="/projects" className={styles.secondaryButton}>
                  View Projects
                </Link>
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
