"use client";

import { useEffect, useMemo, useRef } from "react";
import { Poppins } from "next/font/google";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import styles from "@/components/home/scroll-reveal-statements.module.css";

gsap.registerPlugin(ScrollTrigger);

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500"],
});

const statements = [
  "We design scalable systems.",
  "We build reliable platforms.",
  "We integrate intelligence.",
  "We automate inefficiency.",
  "We simplify complexity.",
  "We deliver technology that works.",
];

export function ScrollRevealStatements() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<HTMLSpanElement[]>([]);

  const splitStatements = useMemo(
    () =>
      statements.map((line) =>
        line.split(" ").map((word, index, arr) => ({
          key: `${line}-${index}`,
          text: index === arr.length - 1 ? word : `${word}\u00A0`,
        })),
      ),
    [],
  );

  useEffect(() => {
    const section = sectionRef.current;
    const words = wordRefs.current.filter(Boolean);

    if (!section || words.length === 0) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(words, { color: "#ffffff" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(words, { color: "#494a54" });

      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          end: "bottom 38%",
          scrub: 1,
        },
      }).to(words, {
        color: "#ffffff",
        stagger: 0.08,
        ease: "none",
      });
    }, section);

    return () => ctx.revert();
  }, []);

  wordRefs.current = [];

  return (
    <section id="about" ref={sectionRef} className={styles.section}>
      <div className={styles.inner}>
        <div className={`${styles.copy} ${poppins.className}`}>
          {splitStatements.map((line, lineIndex) => (
            <p key={statements[lineIndex]} className={styles.line}>
              {line.map((word) => (
                <span
                  key={word.key}
                  ref={(node) => {
                    if (node) {
                      wordRefs.current.push(node);
                    }
                  }}
                  className={styles.word}
                >
                  {word.text}
                </span>
              ))}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
