"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { Poppins } from "next/font/google";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import styles from "@/components/home/faq-section.module.css";

gsap.registerPlugin(ScrollTrigger);

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const manualFaqs = [
  {
    question: "What is a manual system in business operations?",
    answer:
      "A manual system relies on human input to manage tasks like data entry, reporting, and communication, often using spreadsheets, emails, or paper-based methods.",
  },
  {
    question: "What are the common challenges of manual systems?",
    answer:
      "Manual systems are prone to human error, duplication of work, slow processing, and lack of real-time insights across departments.",
  },
  {
    question: "Are manual systems suitable for growing businesses?",
    answer:
      "They may work for small operations initially, but they become inefficient and difficult to scale as the business grows.",
  },
  {
    question: "How do manual systems affect productivity?",
    answer:
      "They consume valuable time on repetitive tasks, reducing overall productivity and limiting focus on strategic work.",
  },
  {
    question: "Can manual systems lead to data inconsistency?",
    answer:
      "Yes, since data is often stored in multiple places, it can become outdated, duplicated, or inconsistent across teams.",
  },
];

const integratedFaqs = [
  {
    question: "What is an integrated system?",
    answer:
      "An integrated system connects multiple business functions like CRM, finance, operations, and communication into one centralized platform.",
  },
  {
    question: "How do integrated systems improve business efficiency?",
    answer:
      "They automate workflows, reduce manual effort, and ensure data flows seamlessly between departments in real time.",
  },
  {
    question: "Are integrated systems customizable?",
    answer:
      "Yes, modern integrated systems can be tailored to fit specific business needs, workflows, and industry requirements.",
  },
  {
    question: "Do integrated systems support scalability?",
    answer:
      "Absolutely. They are designed to grow with your business, allowing you to add new features, users, and modules as needed.",
  },
  {
    question: "Is data more secure in integrated systems?",
    answer:
      "Yes, centralized systems typically offer better security, access control, and data management compared to scattered manual processes.",
  },
];

type AccordionColumnProps = {
  title: string;
  items: { question: string; answer: string }[];
  tone: "manual" | "integrated";
};

function AccordionColumn({ title, items, tone }: AccordionColumnProps) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className={styles.column}>
      <div
        className={`${styles.columnHeader} ${tone === "manual" ? styles.manualHeader : styles.integratedHeader}`}
      >
        <span className={`${styles.columnHeaderText} ${poppins.className}`}>{title}</span>
      </div>

      <div className={styles.accordionList}>
        {items.map((item, index) => {
          const open = openIndex === index;

          return (
            <div
              key={item.question}
              className={`${styles.accordionItem} ${tone === "manual" ? styles.manualItem : styles.integratedItem} ${open ? styles.accordionItemOpen : ""}`}
            >
              <button
                type="button"
                className={styles.accordionTrigger}
                onClick={() => setOpenIndex((current) => (current === index ? -1 : index))}
                aria-expanded={open}
              >
                <span className={`${styles.accordionTitle} ${poppins.className}`}>{item.question}</span>
                <span className={styles.accordionIcon}>{open ? "-" : "+"}</span>
              </button>
              <div className={styles.accordionContent}>
                <div className={styles.accordionInner}>
                  <p className={styles.accordionAnswer}>{item.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function FaqSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const columnsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const columns = columnsRef.current;

    if (!section || !header || !columns) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(header.children, { opacity: 0, y: 28 });
      gsap.set(columns.children, { opacity: 0, y: 34 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          end: "top 34%",
          scrub: 0.9,
        },
      });

      timeline
        .to(header.children, {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          ease: "none",
        })
        .to(
          columns.children,
          {
            opacity: 1,
            y: 0,
            stagger: 0.12,
            ease: "none",
          },
          0.18,
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.shell}>
        <div ref={headerRef} className={styles.header}>
          <span className={`${styles.eyebrow} ${poppins.className}`}>Frequently Asked Questions</span>
          <h2 className={`${styles.title} ${poppins.className}`}>Manual vs Integrated Systems</h2>
        </div>

        <div className={styles.contentPanel}>
          <div ref={columnsRef} className={styles.columns}>
            <AccordionColumn title="Manual Operations" items={manualFaqs} tone="manual" />
            <AccordionColumn title="Integrated Systems" items={integratedFaqs} tone="integrated" />
          </div>
        </div>
      </div>
    </section>
  );
}
