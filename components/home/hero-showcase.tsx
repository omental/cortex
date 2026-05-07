"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import styles from "@/components/home/hero-showcase.module.css";

gsap.registerPlugin(ScrollTrigger);

export function HeroShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const dashboardContainerRef = useRef<HTMLDivElement>(null);
  const circleShapeRef = useRef<HTMLDivElement>(null);
  const heroImageRef = useRef<HTMLDivElement>(null);
  const blurShapeRef = useRef<HTMLDivElement>(null);
  const movingLightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const imageWrap = imageWrapRef.current;
    const dashboardContainer = dashboardContainerRef.current;
    const circleShape = circleShapeRef.current;
    const heroImage = heroImageRef.current;
    const blurShape = blurShapeRef.current;
    const movingLight = movingLightRef.current;

    if (!section || !imageWrap || !dashboardContainer || !circleShape || !heroImage || !blurShape || !movingLight) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(imageWrap, {
        rotateX: 30,
        transformPerspective: 1200,
      });

      gsap.set(dashboardContainer, {
        y: 0,
        scale: 1,
      });

      gsap.set(movingLight, {
        "--light-angle": "-18.2179deg",
        "--light-x": "45.0003%",
      } as gsap.TweenVars);

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          end: "bottom 36%",
          scrub: 1,
        },
      });

      timeline
        .to(
          imageWrap,
          {
            rotateX: 0,
          },
          0,
        )
        .to(
          dashboardContainer,
          {
            y: 1.40735,
            scale: 0.997185,
          },
          0,
        )
        .to(
          heroImage,
          {
            yPercent: 0,
            scale: 1,
          },
          0,
        )
        .fromTo(
          circleShape,
          {
            scale: 1,
            y: 0,
            opacity: 0.34,
          },
          {
            scale: 1.02,
            y: -4,
            opacity: 0.38,
          },
          0,
        )
        .fromTo(
          blurShape,
          {
            scale: 1,
            opacity: 0.38,
          },
          {
            scale: 1.04,
            opacity: 0.46,
          },
          0,
        )
        .to(
          movingLight,
          {
            "--light-angle": "112.607deg",
            "--light-x": "77.3777%",
            opacity: 0.26,
          },
          0,
        )
        .to(
          movingLight,
          {
            xPercent: 0,
            rotation: 0,
          },
          0,
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section}>
      <div ref={imageWrapRef} className={styles.imageWrap}>
        <div ref={dashboardContainerRef} className={styles.dashboardContainer}>
          <div ref={circleShapeRef} className={styles.circleShape} aria-hidden="true" />
          <div ref={heroImageRef} className={styles.heroImage}>
            <Image
              src="/hero-framer-showcase.jpg"
              alt="Cortexx dashboard interface"
              fill
              priority
              sizes="100vw"
              className={styles.heroImageAsset}
            />
          </div>
          <div ref={blurShapeRef} className={styles.blurShape} aria-hidden="true" />
          <div ref={movingLightRef} className={styles.movingLight} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
