/* eslint-disable react/jsx-props-no-spreading */
"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

import styles from "@/components/home/ai-insights-section.module.css";

export function AiInsightsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const cortexY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, 230],
  );

  const cortexScale = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [1, 0.95],
  );

  const cortexBrightness = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [1, 1.3],
  );

  const chipOpacity = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [1, 0.1],
  );

  const chipScale = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [1, 0.92],
  );

  const chipBlur = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, 2],
  );

  const glowScale = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [1, 1.15],
  );

  const glowOpacity = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0.7, 0.7] : [0.55, 1],
  );

  const cortexFilter = useMotionTemplate`brightness(${cortexBrightness})`;
  const chipFilter = useMotionTemplate`blur(${chipBlur}px)`;

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.shell}>
        <div className={styles.header}>
          <div className={styles.eyebrowWrap}>
            <span className={styles.aiBadge}>AI</span>
            <span className={styles.badgeLine} aria-hidden="true" />
            <span className={styles.eyebrow}>Product Insights</span>
          </div>

          <h2 className={styles.title}>
            Intelligence Embedded.
            <br />
            Systems Activated.
          </h2>
        </div>

        <div className={styles.stage}>
          <motion.div
            className={styles.glow}
            style={{
              scale: glowScale,
              opacity: glowOpacity,
            }}
          />

          <div className={styles.circuitLayer} aria-hidden="true" />

          <div className={styles.cortexCardAnchor}>
            <motion.div
              className={styles.cortexCard}
              style={{
                y: cortexY,
                scale: cortexScale,
                filter: cortexFilter,
              }}
            >
              <Image
                src="/ai-cortex-card.png"
                alt="Cortex AI card"
                width={288}
                height={288}
                className={styles.cardImage}
                priority
              />
            </motion.div>
          </div>

          <div className={styles.aiCardAnchor}>
            <motion.div
              className={styles.aiCard}
              style={{
                opacity: chipOpacity,
                scale: chipScale,
                filter: chipFilter,
              }}
            >
              <Image
                src="/ai-chip-base.png"
                alt="AI chip"
                width={288}
                height={288}
                className={styles.cardImage}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
