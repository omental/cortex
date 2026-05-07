"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { Poppins } from "next/font/google";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import type { PublicProjectListItem } from "@/lib/public-projects";
import styles from "@/components/home/selected-projects-stack.module.css";

gsap.registerPlugin(ScrollTrigger);

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400"],
});

const toneClasses = [styles.tone0, styles.tone1, styles.tone2];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 72 72" aria-hidden="true" className={styles.arrowIcon}>
      <path d="M12 36h42" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M41 16 60 36 41 56" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SelectedProjectsStack({ projects }: { projects: PublicProjectListItem[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const cards = cardRefs.current.filter(Boolean) as HTMLAnchorElement[];

    if (!section || !sticky || cards.length !== projects.length) {
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;

    if (reduceMotion || isMobile) {
      return;
    }

    const ctx = gsap.context(() => {
      const settledOffsets = [0, 26, 52];

      cards.forEach((card, index) => {
        gsap.set(card, {
          y: index === 0 ? settledOffsets[0] : window.innerHeight * 0.62,
          scale: 1,
          zIndex: index + 1,
        });
      });

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top 10%",
          end: `+=${projects.length * 900}`,
          scrub: 1.2,
          pin: sticky,
          anticipatePin: 1,
        },
      });

      cards.slice(0, -1).forEach((card, index) => {
        const nextCard = cards[index + 1];

        timeline
          .call(
            () => {
              gsap.set(nextCard, {
                zIndex: projects.length + index + 2,
              });
            },
            undefined,
            index + 0.01,
          )
          .to(
            nextCard,
            {
              y: settledOffsets[index + 1],
            },
            index,
          );
      });

      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }, section);

    return () => ctx.revert();
  }, [projects]);

  cardRefs.current = [];

  return (
    <section ref={sectionRef} className={styles.stackSection}>
      <div ref={stickyRef} className={styles.stackSticky}>
        <div className={styles.stackFrame}>
          {projects.map((project, index) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              ref={(node) => {
                cardRefs.current[index] = node;
              }}
              className={`${styles.projectCard} ${toneClasses[index % toneClasses.length]}`}
            >
              <div className={`${styles.topRow} ${poppins.className}`}>
                <span>{project.year || "2026"}</span>
                <span>{project.industry || "Selected Project"}</span>
              </div>

              <div className={styles.titleRow}>
                <h3 className={`${styles.projectTitle} ${poppins.className}`}>{project.title}</h3>
                <span className={styles.arrowWrap}>
                  <ArrowIcon />
                </span>
              </div>

              <div className={styles.mediaWrap}>
                {project.featuredImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={project.featuredImage} alt={project.title} className={styles.mediaImage} />
                ) : (
                  <div className={styles.mediaFallback} aria-hidden="true" />
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
