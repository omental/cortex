"use client";

import { useLayoutEffect, useRef } from "react";
import { Inter, Poppins } from "next/font/google";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BrainCircuit, Monitor, ServerCog, Smartphone } from "lucide-react";

import styles from "@/components/home/automation-process-section.module.css";

gsap.registerPlugin(ScrollTrigger);

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600"],
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400"],
});

const services = [
  {
    title: "SaaS Platforms",
    description:
      "Scalable SaaS products built for real business operations, reliability, and long-term growth.",
    Icon: ServerCog,
  },
  {
    title: "AI Integration",
    description:
      "Practical AI and intelligent automation integrated into systems to improve workflows and decision-making.",
    Icon: BrainCircuit,
  },
  {
    title: "Websites",
    description:
      "Modern, high-performance websites focused on clarity, speed, and conversion.",
    Icon: Monitor,
  },
  {
    title: "Apps",
    description:
      "Mobile applications designed to integrate seamlessly with business systems and users.",
    Icon: Smartphone,
  },
];

export function AutomationProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const iconRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const eyebrow = eyebrowRef.current;
    const title = titleRef.current;
    const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
    const icons = iconRefs.current.filter(Boolean) as HTMLDivElement[];

    if (!section || !sticky || !eyebrow || !title || cards.length !== 4 || icons.length !== 4) {
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;

    if (reduceMotion || isMobile) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set([eyebrow, title], { opacity: 0, y: 28 });

      cards.forEach((card, index) => {
        gsap.set(card, {
          autoAlpha: index === 0 ? 1 : 0,
          x: index === 0 ? 0 : 140,
          y: 0,
          rotate: index === 0 ? 0 : 10,
          scale: index === 0 ? 1 : 0.98,
        });
      });

      icons.forEach((icon, index) => {
        gsap.set(icon, {
          autoAlpha: index === 0 ? 1 : 0,
          x: index === 0 ? 0 : 54,
          y: index === 0 ? 0 : 22,
          scale: index === 0 ? 1 : 0.92,
          rotation: index === 0 ? 0 : 10,
        });
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            end: "top 46%",
            scrub: 0.8,
          },
        })
        .to(eyebrow, { opacity: 1, y: 0, ease: "none" }, 0)
        .to(title, { opacity: 1, y: 0, ease: "none" }, 0.06);

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top 12%",
          end: "+=3600",
          scrub: 1.6,
          pin: sticky,
          anticipatePin: 1,
        },
      });

      [0, 1, 2].forEach((index) => {
        timeline
          .to(
            cards[index],
            {
              autoAlpha: 0,
              x: -140,
              y: 0,
              rotate: -10,
              scale: 0.985,
            },
            index,
          )
          .fromTo(
            cards[index + 1],
            {
              autoAlpha: 0,
              x: 140,
              y: 0,
              rotate: 10,
              scale: 0.985,
            },
            {
              autoAlpha: 1,
              x: 0,
              y: 0,
              rotate: 0,
              scale: 1,
            },
            index,
          )
          .to(
            icons[index],
            {
              autoAlpha: 0,
              x: -54,
              y: -18,
              scale: 0.9,
              rotation: -8,
            },
            index,
          )
          .fromTo(
            icons[index + 1],
            {
              autoAlpha: 0,
              x: 54,
              y: 18,
              scale: 0.9,
              rotation: 10,
            },
            {
              autoAlpha: 1,
              x: 0,
              y: 0,
              scale: 1,
              rotation: 0,
            },
            index,
          );
      });

      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }, section);

    return () => ctx.revert();
  }, []);

  cardRefs.current = [];
  iconRefs.current = [];

  return (
    <section id="services" ref={sectionRef} className={styles.section}>
      <div ref={stickyRef} className={styles.stickyWrap}>
        <div className={styles.headingWrap}>
          <span ref={eyebrowRef} className={`${styles.eyebrow} ${poppins.className}`}>
            Product Insights
          </span>
          <h2 ref={titleRef} className={`${styles.title} ${poppins.className}`}>
            What We Do
          </h2>
        </div>

        <div className={styles.frame}>
          <div className={styles.frameCorners} aria-hidden="true">
            <span className={styles.cornerTopLeft} />
            <span className={styles.cornerTopRight} />
            <span className={styles.cornerBottomLeft} />
            <span className={styles.cornerBottomRight} />
          </div>

          <div className={styles.arcGlow} aria-hidden="true" />

          {services.map(({ Icon, title, description }, index) => (
            <div
              key={title}
              ref={(node) => {
                cardRefs.current[index] = node;
              }}
              className={index === 0 ? `${styles.stepCard} ${styles.stepCardActive}` : styles.stepCard}
            >
              <div className={styles.mobileIconWrap}>
                <div className={styles.iconChip}>
                  <div className={styles.iconInner}>
                    <Icon className={styles.iconGraphic} strokeWidth={1.9} />
                  </div>
                </div>
              </div>
              <h3 className={`${styles.cardTitle} ${poppins.className}`}>{title}</h3>
              <p className={`${styles.cardDescription} ${inter.className}`}>{description}</p>
            </div>
          ))}

          <div className={styles.iconLayer} aria-hidden="true">
            {services.map(({ Icon, title }, index) => (
              <div
                key={title}
                ref={(node) => {
                  iconRefs.current[index] = node;
                }}
                className={index === 0 ? `${styles.floatingIcon} ${styles.floatingIconActive}` : styles.floatingIcon}
              >
                <div className={styles.iconChip}>
                  <div className={styles.iconInner}>
                    <Icon className={styles.iconGraphic} strokeWidth={1.9} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
