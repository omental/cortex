"use client";

import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type Variants } from "framer-motion";
import { ArrowRight, CalendarDays, ChevronDown, MessageSquareText, Workflow } from "lucide-react";
import { useId, useState } from "react";

import { HomeHeader } from "@/components/home/home-header";

import styles from "@/components/public/contact-page.module.css";

const heroTags = [
  "SaaS Platforms",
  "AI Integration",
  "Websites",
  "Apps",
  "Product Strategy",
  "Automation",
];

const serviceOptions = [
  "SaaS Platforms",
  "AI Integration",
  "Websites",
  "Apps",
  "Not Sure Yet",
];

const budgetOptions = [
  "Under $1,000",
  "$1,000 - $3,000",
  "$3,000 - $7,000",
  "$7,000+",
  "Not Sure Yet",
];

const contactOptions = [
  {
    icon: MessageSquareText,
    title: "Project Inquiry",
    text: "Tell us what you want to build and we'll review the best next step.",
  },
  {
    icon: CalendarDays,
    title: "Discovery Call",
    text: "Share your goals and we'll help shape the project direction.",
  },
  {
    icon: Workflow,
    title: "Remote Collaboration",
    text: "We work remotely with businesses, startups, and product teams across different regions.",
  },
];

const processSteps = [
  {
    title: "We Review Your Message",
    text: "We look at your project type, goals, timeline, and current stage.",
  },
  {
    title: "We Clarify the Scope",
    text: "We identify the right questions, required features, and possible technical direction.",
  },
  {
    title: "We Suggest the Best Path",
    text: "We recommend whether you need a website, app, SaaS platform, AI integration, or phased build.",
  },
  {
    title: "We Plan the First Step",
    text: "We help define a practical starting point so the project can move forward clearly.",
  },
];

const projectTypes = [
  "SaaS Platform Development",
  "AI Workflow Automation",
  "Website Design & Development",
  "Mobile App Development",
  "Dashboard Development",
  "Admin Panel Development",
  "CMS Development",
  "API Integration",
  "Product Redesign",
  "MVP Planning",
  "Technical Consultation",
  "Long-Term Product Support",
];

const faqs = [
  {
    question: "Do I need a complete project plan before contacting you?",
    answer:
      "No. You can contact us with an idea, rough requirement, existing system, or problem you want to solve.",
  },
  {
    question: "Can you help decide whether I need a website, app, SaaS platform, or AI integration?",
    answer:
      "Yes. We can help clarify the right direction based on your goals, users, budget, and workflow.",
  },
  {
    question: "Do you work with existing systems?",
    answer:
      "Yes. We can improve, redesign, integrate, or extend existing websites, apps, dashboards, and business tools.",
  },
  {
    question: "Can the project be built in phases?",
    answer:
      "Yes. We prefer phased builds when the project is large, unclear, or needs validation before full development.",
  },
  {
    question: "Do you provide design and development together?",
    answer:
      "Yes. We can handle strategy, UI/UX, development, integration, testing, and launch support.",
  },
];

const relatedServices = [
  { label: "SaaS Platforms", href: "/services/saas-platforms" },
  { label: "AI Integration", href: "/services/ai-integration" },
  { label: "Websites", href: "/services/websites" },
  { label: "Apps", href: "/services/apps" },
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
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

const sectionStagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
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
      duration: 0.82,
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
  eyebrow: string;
  titleLines: string[];
  text?: string;
  className?: string;
};

function SectionHeading({ eyebrow, titleLines, text, className }: SectionHeadingProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className}>
        <span className={styles.sectionLabel}>{eyebrow}</span>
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
      <motion.span className={styles.sectionLabel} variants={softFade}>
        {eyebrow}
      </motion.span>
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
      <div className={styles.visualTopBar} aria-hidden="true">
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

type FormState = {
  name: string;
  email: string;
  company: string;
  serviceInterest: string;
  budget: string;
  message: string;
  website: string;
};

const initialFormState: FormState = {
  name: "",
  email: "",
  company: "",
  serviceInterest: "",
  budget: "",
  message: "",
  website: "",
};

type SubmitState = "idle" | "loading" | "success" | "error";

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;

  return <p className={styles.fieldError}>{message}</p>;
}

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const panelId = useId();

  return (
    <motion.div className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ""}`} variants={fadeUp}>
      <button
        type="button"
        className={styles.faqTrigger}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
      >
        <span className={styles.faqQuestion}>{question}</span>
        <span className={styles.faqIconWrap} aria-hidden="true">
          <ChevronDown className={`${styles.faqIcon} ${isOpen ? styles.faqIconOpen : ""}`} size={18} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            id={panelId}
            className={styles.faqAnswerWrap}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: easeOut }}
          >
            <p className={styles.faqAnswer}>{answer}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}

export function ContactPage() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const heroGlowY = useTransform(scrollYProgress, [0, 0.35], shouldReduceMotion ? [0, 0] : [0, -60]);
  const pageGlowScale = useTransform(scrollYProgress, [0, 0.45], shouldReduceMotion ? [1, 1] : [1, 1.14]);
  const heroVisualY = useTransform(scrollYProgress, [0, 0.35], shouldReduceMotion ? [0, 0] : [0, -18]);
  const ctaGlowY = useTransform(scrollYProgress, [0.4, 0.95], shouldReduceMotion ? [0, 0] : [0, -20]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 70, damping: 18, mass: 0.7 });
  const springY = useSpring(pointerY, { stiffness: 70, damping: 18, mass: 0.7 });

  const [form, setForm] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [submitMessage, setSubmitMessage] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  function handleVisualMove(event: React.MouseEvent<HTMLDivElement>) {
    if (shouldReduceMotion) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const offsetX = event.clientX - bounds.left - bounds.width / 2;
    const offsetY = event.clientY - bounds.top - bounds.height / 2;
    pointerX.set(offsetX * 0.045);
    pointerY.set(offsetY * 0.04);
  }

  function handleVisualLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
    if (submitState !== "idle") {
      setSubmitState("idle");
      setSubmitMessage("");
    }
  }

  function validateForm(values: FormState) {
    const nextErrors: Record<string, string> = {};

    if (!values.name.trim()) nextErrors.name = "Please enter your full name.";
    if (!values.email.trim()) nextErrors.email = "Please enter your email address.";
    else if (!isValidEmail(values.email.trim())) nextErrors.email = "Please enter a valid email address.";
    if (!values.message.trim()) nextErrors.message = "Please share a few details about your project.";

    return nextErrors;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateForm(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitState("error");
      setSubmitMessage("Please review the highlighted fields and try again.");
      return;
    }

    setSubmitState("loading");
    setSubmitMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(payload.message || "Something went wrong.");
      }

      setSubmitState("success");
      setSubmitMessage("Thanks - your message has been sent. We'll review it and get back to you soon.");
      setForm(initialFormState);
      setErrors({});
    } catch (error) {
      console.error("Contact form submission failed", error);
      setSubmitState("error");
      setSubmitMessage("Something went wrong while sending your message. Please try again in a moment.");
    }
  }

  return (
    <main className={styles.page}>
      <motion.div className={styles.pageGlow} style={{ y: heroGlowY, scale: pageGlowScale }} aria-hidden="true" />

      <div className={styles.container}>
        <HomeHeader />

        <section className={styles.hero}>
          <motion.div className={styles.heroCopy} variants={heroStagger} initial="hidden" animate="visible">
            <motion.span className={styles.eyebrow} variants={softFade}>
              Contact Us
            </motion.span>

            <h1 className={styles.headline}>
              {["Let's Build Something", "Useful Together."].map((line) => (
                <span key={line} className={styles.titleLineWrap}>
                  <motion.span className={styles.titleLine} variants={lineReveal}>
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p className={styles.supporting} variants={fadeUp}>
              Tell us about your project, idea, or business challenge. We&apos;ll help you understand the right digital
              solution and the best next step.
            </motion.p>

            <motion.div className={styles.heroActions} variants={fadeUp}>
              <a href="#contact-form" className={styles.primaryButton}>
                <span>Start a Project</span>
                <ArrowRight size={16} />
              </a>
              <a href="#contact-form" className={styles.secondaryButton}>
                Contact
              </a>
            </motion.div>

            <motion.div className={styles.tagRow} variants={sectionStagger}>
              {heroTags.map((tag) => (
                <motion.span key={tag} className={styles.tagPill} variants={softFade}>
                  {tag}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className={styles.heroVisualWrap}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 32, scale: 0.96 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.05, ease: easeOut, delay: 0.18 }}
            style={{ y: heroVisualY }}
            onMouseMove={handleVisualMove}
            onMouseLeave={handleVisualLeave}
          >
            <motion.div className={styles.heroVisualAura} style={{ y: heroGlowY }} aria-hidden="true" />
            <motion.div
              className={styles.heroVisualCardWrap}
              style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
            >
              <VisualImage
                label="Contact workflow interface"
                src="/contact-hero-section.png"
                alt="Premium contact workflow interface showing communication threads, form panels, and scheduling tools"
                className={styles.heroVisualCard}
                sizes="(max-width: 1100px) 100vw, 48vw"
              />
            </motion.div>
          </motion.div>
        </section>

        <section id="contact-form" className={styles.section}>
          <SectionHeading
            className={styles.sectionHeader}
            eyebrow="START A CONVERSATION"
            titleLines={["Share your project details."]}
          />

          <div className={styles.formLayout}>
            <Reveal className={styles.formCardWrap}>
              <form className={styles.formCard} onSubmit={handleSubmit} noValidate>
                <div className={styles.formGrid}>
                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>Full Name</span>
                    <input
                      type="text"
                      name="name"
                      autoComplete="name"
                      value={form.name}
                      onChange={(event) => updateField("name", event.target.value)}
                      className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
                    />
                    <FieldError message={errors.name} />
                  </label>

                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>Email Address</span>
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(event) => updateField("email", event.target.value)}
                      className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
                    />
                    <FieldError message={errors.email} />
                  </label>

                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>Company / Organization</span>
                    <input
                      type="text"
                      name="company"
                      autoComplete="organization"
                      value={form.company}
                      onChange={(event) => updateField("company", event.target.value)}
                      className={styles.input}
                    />
                  </label>

                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>Service Interest</span>
                    <select
                      name="serviceInterest"
                      value={form.serviceInterest}
                      onChange={(event) => updateField("serviceInterest", event.target.value)}
                      className={styles.select}
                    >
                      <option value="">Select a service</option>
                      {serviceOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>Project Budget</span>
                    <select
                      name="budget"
                      value={form.budget}
                      onChange={(event) => updateField("budget", event.target.value)}
                      className={styles.select}
                    >
                      <option value="">Select a range</option>
                      {budgetOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className={styles.fieldHidden} aria-hidden="true">
                    <span className={styles.fieldLabel}>Website</span>
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(event) => updateField("website", event.target.value)}
                      className={styles.input}
                    />
                  </label>

                  <label className={`${styles.field} ${styles.fieldFull}`}>
                    <span className={styles.fieldLabel}>Message</span>
                    <textarea
                      name="message"
                      rows={6}
                      value={form.message}
                      onChange={(event) => updateField("message", event.target.value)}
                      className={`${styles.textarea} ${errors.message ? styles.inputError : ""}`}
                    />
                    <FieldError message={errors.message} />
                  </label>
                </div>

                <div className={styles.formFooter}>
                  <button type="submit" className={styles.primaryButton} disabled={submitState === "loading"}>
                    <span>{submitState === "loading" ? "Sending..." : "Send Message"}</span>
                    <ArrowRight size={16} />
                  </button>

                  <AnimatePresence mode="wait">
                    {submitMessage ? (
                      <motion.p
                        key={submitState}
                        className={`${styles.submitMessage} ${
                          submitState === "success" ? styles.submitMessageSuccess : styles.submitMessageError
                        }`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                      >
                        {submitMessage}
                      </motion.p>
                    ) : null}
                  </AnimatePresence>
                </div>
              </form>
            </Reveal>

            <Reveal className={styles.formAside} delay={0.08}>
              <VisualImage
                label="Project inquiry form system"
                src="/contact-form-section.png"
                alt="Premium contact form visual showing project inquiry fields and scheduling interface"
                className={styles.formVisualCard}
                sizes="(max-width: 1100px) 100vw, 36vw"
              />
            </Reveal>
          </div>
        </section>

        <section className={styles.section}>
          <SectionHeading
            className={styles.sectionHeader}
            eyebrow="WAYS TO REACH US"
            titleLines={["Prefer a direct conversation?"]}
          />

          <motion.div
            className={styles.optionGrid}
            variants={sectionStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.18 }}
          >
            {contactOptions.map(({ icon: Icon, title, text }) => (
              <motion.article key={title} className={styles.optionCard} variants={fadeUp}>
                <span className={styles.optionIconWrap}>
                  <Icon size={18} />
                </span>
                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.cardText}>{text}</p>
              </motion.article>
            ))}
          </motion.div>

          <Reveal className={styles.sectionVisualWrap} delay={0.08}>
            <VisualImage
              label="Connected communication channels"
              src="/contact-information-section.png"
              alt="Communication visual showing connected contact channels, profiles, and conversation nodes"
              className={styles.sectionVisualCard}
              sizes="100vw"
            />
          </Reveal>
        </section>

        <section className={styles.section}>
          <SectionHeading
            className={styles.sectionHeader}
            eyebrow="PROCESS"
            titleLines={["What happens after you contact us?"]}
          />

          <motion.div
            className={styles.processGrid}
            variants={sectionStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.16 }}
          >
            {processSteps.map((step, index) => (
              <motion.article key={step.title} className={styles.processCard} variants={fadeUp}>
                <span className={styles.processIndex}>{index + 1}</span>
                <h3 className={styles.cardTitle}>{step.title}</h3>
                <p className={styles.cardText}>{step.text}</p>
              </motion.article>
            ))}
          </motion.div>

          <Reveal className={styles.sectionVisualWrap} delay={0.08}>
            <VisualImage
              label="What happens next"
              src="/contact-process-section.png"
              alt="Process visual showing inquiry review, planning, agreement, and project kickoff stages"
              className={styles.sectionVisualCard}
              sizes="100vw"
            />
          </Reveal>
        </section>

        <section className={styles.section}>
          <SectionHeading
            className={styles.sectionHeader}
            eyebrow="PROJECT TYPES"
            titleLines={["We can help with different kinds", "of digital projects."]}
          />

          <motion.div
            className={styles.projectTypeGrid}
            variants={sectionStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {projectTypes.map((item) => (
              <motion.div key={item} className={styles.projectTypePill} variants={fadeUp}>
                {item}
              </motion.div>
            ))}
          </motion.div>

          <Reveal className={styles.sectionVisualWrap} delay={0.08}>
            <VisualImage
              label="Project ecosystem map"
              src="/contact-project-types-section.png"
              alt="Digital product ecosystem visual connecting SaaS, AI, websites, mobile apps, analytics, and payments"
              className={styles.sectionVisualCard}
              sizes="100vw"
            />
          </Reveal>
        </section>

        <section className={styles.section}>
          <SectionHeading
            className={styles.sectionHeader}
            eyebrow="FAQ"
            titleLines={["Common questions before starting."]}
          />

          <motion.div
            className={styles.faqList}
            variants={sectionStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.16 }}
          >
            {faqs.map((faq, index) => (
              <FAQItem
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
                isOpen={openFaq === index}
                onToggle={() => setOpenFaq((current) => (current === index ? null : index))}
              />
            ))}
          </motion.div>

          <Reveal className={styles.sectionVisualWrap} delay={0.08}>
            <VisualImage
              label="FAQ knowledge interface"
              src="/contact-faq-section.png"
              alt="Knowledge interface visual showing focused question cards and connected help content"
              className={styles.sectionVisualCard}
              sizes="100vw"
            />
          </Reveal>
        </section>

        <section className={styles.section}>
          <motion.div
            className={styles.ctaPanel}
            initial={{ opacity: 0, scale: 0.97, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.24 }}
            transition={{ duration: 0.95, ease: easeOut }}
          >
            <motion.div className={styles.ctaGlow} style={{ y: ctaGlowY }} aria-hidden="true" />
            <div className={styles.ctaContent}>
              <SectionHeading
                className={styles.ctaHeader}
                eyebrow="READY WHEN YOU ARE"
                titleLines={["Have an Idea Worth Building?"]}
                text="Send us a message and we'll help you shape it into a clear, practical digital product plan."
              />

              <div className={styles.heroActions}>
                <a href="#contact-form" className={styles.primaryButton}>
                  <span>Start a Project</span>
                  <ArrowRight size={16} />
                </a>
                <Link href="/services" className={styles.secondaryButton}>
                  Explore Services
                </Link>
              </div>

              <div className={styles.relatedLinks}>
                {relatedServices.map((service) => (
                  <Link key={service.label} href={service.href as Route} className={styles.relatedLink}>
                    {service.label}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
