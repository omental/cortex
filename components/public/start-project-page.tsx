"use client";

import Link from "next/link";
import type { Route } from "next";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import {
  ArrowRight,
  Bot,
  Boxes,
  ChevronDown,
  CircleDollarSign,
  Clock3,
  FileText,
  LayoutPanelTop,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";
import { type FormEvent, useRef, useState } from "react";

import { HomeHeader } from "@/components/home/home-header";

import styles from "@/components/public/start-project-page.module.css";

const heroTags = [
  "SaaS Platforms",
  "AI Integration",
  "Websites",
  "Apps",
  "Automation",
  "Product Strategy",
];

const projectTypeOptions = [
  "SaaS Platform",
  "AI Integration",
  "Website",
  "Mobile App",
  "Internal Tool / Dashboard",
  "Not Sure Yet",
];

const timelineOptions = [
  "ASAP",
  "2-4 Weeks",
  "1-2 Months",
  "3+ Months",
  "Not Sure Yet",
];

const budgetOptions = [
  "Under $1,000",
  "$1,000 - $3,000",
  "$3,000 - $7,000",
  "$7,000+",
  "Not Sure Yet",
];

const helpfulDetails = [
  {
    title: "Business Goal",
    text: "Explain what problem the project should solve and why it matters.",
    Icon: Sparkles,
  },
  {
    title: "Users & Workflow",
    text: "Tell us who will use the product and what they need to do.",
    Icon: Users,
  },
  {
    title: "Features & Priorities",
    text: "List the must-have features and what can wait for later phases.",
    Icon: Workflow,
  },
  {
    title: "Timeline & Budget",
    text: "Share your expected timeline and budget range so we can plan realistically.",
    Icon: CircleDollarSign,
  },
];

const projectTypes = [
  {
    title: "SaaS Platforms",
    description: "Scalable product systems built for operations, reliability, and growth.",
    href: "/services/saas-platforms" as Route,
    Icon: Boxes,
  },
  {
    title: "AI Integration",
    description: "Practical automation, assistants, and intelligence layered into workflows.",
    href: "/services/ai-integration" as Route,
    Icon: Bot,
  },
  {
    title: "Websites",
    description: "High-performance websites designed for clarity, speed, and conversion.",
    href: "/services/websites" as Route,
    Icon: LayoutPanelTop,
  },
  {
    title: "Apps",
    description: "Connected mobile experiences that extend access to users and teams.",
    href: "/services/apps" as Route,
    Icon: Smartphone,
  },
];

const processSteps = [
  {
    title: "Review",
    text: "We review your project request, goals, timeline, and current context.",
    Icon: FileText,
  },
  {
    title: "Clarify",
    text: "We identify missing details, risks, technical needs, and possible scope.",
    Icon: ShieldCheck,
  },
  {
    title: "Recommend",
    text: "We suggest the best starting point, service direction, and phased roadmap.",
    Icon: Sparkles,
  },
  {
    title: "Plan",
    text: "We define the first practical step so the project can move forward clearly.",
    Icon: Clock3,
  },
];

const faqs = [
  {
    question: "Do I need a full specification before submitting?",
    answer: "No. A clear idea, problem, or rough requirement is enough.",
  },
  {
    question: "Can you help decide what type of product I need?",
    answer:
      "Yes. We can help determine whether your idea needs a website, SaaS platform, app, AI integration, or phased approach.",
  },
  {
    question: "Can I submit an existing project for redesign or improvement?",
    answer:
      "Yes. You can share existing systems, websites, apps, or workflows that need improvement.",
  },
  {
    question: "Can large projects be built in phases?",
    answer: "Yes. We prefer phased builds when scope is large or needs validation.",
  },
  {
    question: "Will my request be saved?",
    answer: "Yes. The project request is saved in PostgreSQL and an internal notification email is sent.",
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

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.82,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

type FormState = {
  fullName: string;
  email: string;
  company: string;
  projectTitle: string;
  projectType: string;
  projectDescription: string;
  mainGoal: string;
  timeline: string;
  budgetRange: string;
  existingUrl: string;
  featuresNeeded: string;
  currentChallenges: string;
  preferredTechStack: string;
  referralSource: string;
  website: string;
};

const initialFormState: FormState = {
  fullName: "",
  email: "",
  company: "",
  projectTitle: "",
  projectType: "",
  projectDescription: "",
  mainGoal: "",
  timeline: "",
  budgetRange: "",
  existingUrl: "",
  featuresNeeded: "",
  currentChallenges: "",
  preferredTechStack: "",
  referralSource: "",
  website: "",
};

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <span className={styles.fieldLabel}>{children}</span>;
}

export function StartProjectPage() {
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const glowY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, 120]);
  const gridY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, -40]);

  const [formValues, setFormValues] = useState<FormState>(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  function updateField<K extends keyof FormState>(field: K, value: FormState[K]) {
    setFormValues((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setFormStatus(null);

    try {
      const response = await fetch("/api/start-project", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formValues),
      });

      const payload = (await response.json().catch(() => null)) as { message?: string } | null;

      if (!response.ok) {
        throw new Error(payload?.message || "We could not submit your project request right now.");
      }

      setFormValues(initialFormState);
      setFormStatus({
        type: "success",
        message: "Thanks - your project request has been submitted. We'll review it and get back to you soon.",
      });
    } catch (error) {
      setFormStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "We could not submit your project request right now. Please try again in a moment.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className={styles.page}>
      <motion.div className={styles.pageGlowPrimary} style={{ y: glowY }} aria-hidden="true" />
      <motion.div className={styles.pageGlowSecondary} style={{ y: glowY }} aria-hidden="true" />
      <div className={styles.container}>
        <HomeHeader />

        <section ref={heroRef} className={styles.hero}>
          <motion.div
            className={styles.heroGrid}
            style={{ y: gridY }}
            aria-hidden="true"
          />

          <motion.div
            className={styles.heroCopy}
            initial={shouldReduceMotion ? false : "hidden"}
            animate={shouldReduceMotion ? undefined : "visible"}
            variants={containerVariants}
          >
            <motion.span className={styles.eyebrow} variants={fadeUp}>
              Start a Project
            </motion.span>

            <h1 className={styles.headlineWrap}>
              {["Tell Us What You", "Want to Build."].map((line) => (
                <motion.span key={line} className={styles.headlineLine} variants={fadeUp}>
                  <span className={styles.headline}>{line}</span>
                </motion.span>
              ))}
            </h1>

            <motion.p className={styles.supporting} variants={fadeUp}>
              Share your goals, requirements, timeline, and business context. We&apos;ll review your
              project and help define the best path forward.
            </motion.p>

            <motion.div className={styles.heroActions} variants={fadeUp}>
              <a href="#project-request-form" className={styles.primaryButton}>
                Start Project Form
              </a>
              <Link href="/services" className={styles.secondaryButton}>
                Explore Services
              </Link>
            </motion.div>

            <motion.div className={styles.tagRow} variants={containerVariants}>
              {heroTags.map((tag) => (
                <motion.span key={tag} className={styles.tag} variants={fadeUp}>
                  {tag}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        </section>

        <section id="project-request-form" className={styles.section}>
          <motion.div
            className={styles.sectionHeader}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.sectionLabel}>Project Details</span>
            <h2 className={styles.sectionTitle}>Give us the details we need to understand your project.</h2>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            className={styles.formCard}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 32, scale: 0.98 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.formIntro}>
              <p className={styles.formKicker}>Serious project intake</p>
              <p className={styles.formSummary}>
                The more context you share here, the more useful our first response can be.
              </p>
            </div>

            <div className={styles.formGrid}>
              <label className={styles.field}>
                <FieldLabel>Full Name</FieldLabel>
                <input
                  value={formValues.fullName}
                  onChange={(event) => updateField("fullName", event.target.value)}
                  className={styles.input}
                  required
                />
              </label>

              <label className={styles.field}>
                <FieldLabel>Email Address</FieldLabel>
                <input
                  type="email"
                  value={formValues.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  className={styles.input}
                  required
                />
              </label>

              <label className={styles.field}>
                <FieldLabel>Company / Organization</FieldLabel>
                <input
                  value={formValues.company}
                  onChange={(event) => updateField("company", event.target.value)}
                  className={styles.input}
                />
              </label>

              <label className={styles.field}>
                <FieldLabel>Project Title</FieldLabel>
                <input
                  value={formValues.projectTitle}
                  onChange={(event) => updateField("projectTitle", event.target.value)}
                  className={styles.input}
                  required
                />
              </label>

              <label className={styles.field}>
                <FieldLabel>Project Type</FieldLabel>
                <div className={styles.selectWrap}>
                  <select
                    value={formValues.projectType}
                    onChange={(event) => updateField("projectType", event.target.value)}
                    className={styles.select}
                    required
                  >
                    <option value="">Select project type</option>
                    {projectTypeOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={16} className={styles.selectIcon} />
                </div>
              </label>

              <label className={styles.field}>
                <FieldLabel>Existing Website or App URL</FieldLabel>
                <input
                  value={formValues.existingUrl}
                  onChange={(event) => updateField("existingUrl", event.target.value)}
                  className={styles.input}
                  placeholder="https://"
                />
              </label>

              <label className={`${styles.field} ${styles.fieldFull}`}>
                <FieldLabel>Project Description</FieldLabel>
                <textarea
                  value={formValues.projectDescription}
                  onChange={(event) => updateField("projectDescription", event.target.value)}
                  className={styles.textarea}
                  rows={6}
                  required
                />
              </label>

              <label className={`${styles.field} ${styles.fieldFull}`}>
                <FieldLabel>Main Goal</FieldLabel>
                <textarea
                  value={formValues.mainGoal}
                  onChange={(event) => updateField("mainGoal", event.target.value)}
                  className={styles.textarea}
                  rows={5}
                  required
                />
              </label>

              <label className={styles.field}>
                <FieldLabel>Timeline</FieldLabel>
                <div className={styles.selectWrap}>
                  <select
                    value={formValues.timeline}
                    onChange={(event) => updateField("timeline", event.target.value)}
                    className={styles.select}
                    required
                  >
                    <option value="">Select timeline</option>
                    {timelineOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={16} className={styles.selectIcon} />
                </div>
              </label>

              <label className={styles.field}>
                <FieldLabel>Budget Range</FieldLabel>
                <div className={styles.selectWrap}>
                  <select
                    value={formValues.budgetRange}
                    onChange={(event) => updateField("budgetRange", event.target.value)}
                    className={styles.select}
                    required
                  >
                    <option value="">Select budget range</option>
                    {budgetOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={16} className={styles.selectIcon} />
                </div>
              </label>

              <label className={`${styles.field} ${styles.fieldFull}`}>
                <FieldLabel>Features Needed</FieldLabel>
                <textarea
                  value={formValues.featuresNeeded}
                  onChange={(event) => updateField("featuresNeeded", event.target.value)}
                  className={styles.textarea}
                  rows={4}
                />
              </label>

              <label className={`${styles.field} ${styles.fieldFull}`}>
                <FieldLabel>Current Challenges</FieldLabel>
                <textarea
                  value={formValues.currentChallenges}
                  onChange={(event) => updateField("currentChallenges", event.target.value)}
                  className={styles.textarea}
                  rows={4}
                />
              </label>

              <label className={styles.field}>
                <FieldLabel>Preferred Tech Stack</FieldLabel>
                <input
                  value={formValues.preferredTechStack}
                  onChange={(event) => updateField("preferredTechStack", event.target.value)}
                  className={styles.input}
                />
              </label>

              <label className={styles.field}>
                <FieldLabel>How did you hear about us?</FieldLabel>
                <input
                  value={formValues.referralSource}
                  onChange={(event) => updateField("referralSource", event.target.value)}
                  className={styles.input}
                />
              </label>

              <label className={styles.honeypot} aria-hidden="true">
                <FieldLabel>Website</FieldLabel>
                <input
                  tabIndex={-1}
                  autoComplete="off"
                  value={formValues.website}
                  onChange={(event) => updateField("website", event.target.value)}
                  className={styles.input}
                />
              </label>
            </div>

            <div className={styles.formFooter}>
              <button type="submit" className={styles.primaryButton} disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Submit Project Request"}
              </button>

              <AnimatePresence mode="wait">
                {formStatus ? (
                  <motion.p
                    key={formStatus.type}
                    className={formStatus.type === "success" ? styles.successMessage : styles.errorMessage}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {formStatus.message}
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </div>
          </motion.form>
        </section>

        <section className={styles.section}>
          <motion.div
            className={styles.sectionHeader}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.sectionLabel}>Helpful Details</span>
            <h2 className={styles.sectionTitle}>The clearer the request, the better the first conversation.</h2>
          </motion.div>

          <motion.div
            className={styles.cardGrid}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView={shouldReduceMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.12 }}
            variants={containerVariants}
          >
            {helpfulDetails.map(({ title, text, Icon }) => (
              <motion.article key={title} className={styles.detailCard} variants={fadeUp}>
                <span className={styles.cardIcon}>
                  <Icon size={20} strokeWidth={1.9} />
                </span>
                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.cardText}>{text}</p>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section className={styles.section}>
          <motion.div
            className={styles.sectionHeader}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.sectionLabel}>What We Can Build</span>
            <h2 className={styles.sectionTitle}>Start with an idea. We&apos;ll help shape the right system.</h2>
          </motion.div>

          <motion.div
            className={styles.serviceGrid}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView={shouldReduceMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.12 }}
            variants={containerVariants}
          >
            {projectTypes.map(({ title, description, href, Icon }) => (
              <motion.div key={title} variants={fadeUp}>
                <Link href={href} className={styles.serviceCard}>
                  <span className={styles.cardIcon}>
                    <Icon size={20} strokeWidth={1.9} />
                  </span>
                  <h3 className={styles.cardTitle}>{title}</h3>
                  <p className={styles.cardText}>{description}</p>
                  <span className={styles.inlineLink}>
                    Learn More
                    <ArrowRight size={16} strokeWidth={1.9} />
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section className={styles.section}>
          <motion.div
            className={styles.sectionHeader}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.sectionLabel}>After Submission</span>
            <h2 className={styles.sectionTitle}>What happens next?</h2>
          </motion.div>

          <motion.div
            className={styles.processGrid}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView={shouldReduceMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.12 }}
            variants={containerVariants}
          >
            {processSteps.map(({ title, text, Icon }, index) => (
              <motion.article key={title} className={styles.processCard} variants={fadeUp}>
                <div className={styles.processTop}>
                  <span className={styles.processIndex}>0{index + 1}</span>
                  <span className={styles.processIcon}>
                    <Icon size={18} strokeWidth={1.9} />
                  </span>
                </div>
                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.cardText}>{text}</p>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section className={styles.section}>
          <motion.div
            className={styles.sectionHeader}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.sectionLabel}>FAQ</span>
            <h2 className={styles.sectionTitle}>Questions before submitting.</h2>
          </motion.div>

          <motion.div
            className={styles.faqList}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView={shouldReduceMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.12 }}
            variants={containerVariants}
          >
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;

              return (
                <motion.article key={faq.question} className={styles.faqItem} variants={fadeUp}>
                  <button
                    type="button"
                    className={styles.faqButton}
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={isOpen ? styles.faqIconOpen : styles.faqIcon} size={18} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        className={styles.faqAnswerWrap}
                        initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={shouldReduceMotion ? undefined : { height: "auto", opacity: 1 }}
                        exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className={styles.faqAnswer}>{faq.answer}</p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </motion.article>
              );
            })}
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
            <div className={styles.ctaBody}>
              <span className={styles.sectionLabel}>Not Ready Yet?</span>
              <h2 className={styles.sectionTitle}>Need a Simpler Conversation First?</h2>
              <p className={styles.sectionText}>
                If your idea is still early, you can use the Contact page instead and we&apos;ll help you
                shape the direction.
              </p>
              <div className={styles.heroActions}>
                <Link href="/contact" className={styles.primaryButton}>
                  Contact
                </Link>
                <Link href="/services" className={styles.secondaryButton}>
                  Explore Services
                </Link>
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
