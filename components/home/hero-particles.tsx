"use client";

import type { CSSProperties } from "react";

import styles from "@/components/home/hero-particles.module.css";

const particles = Array.from({ length: 56 }, (_, index) => {
  const left = (index * 17) % 100;
  const top = (index * 29) % 100;
  const size = 2 + (index % 4);
  const duration = 16 + (index % 9) * 2.35;
  const delay = (index % 7) * -2.1;
  const driftX = ((index % 5) - 2) * 7;
  const opacity = 0.25 + (index % 5) * 0.08;
  const hue = index % 4;

  return {
    left,
    top,
    size,
    duration,
    delay,
    driftX,
    opacity,
    hue,
  };
});

const glowDots = [
  { left: 12, top: 18, size: 188, opacity: 0.24, hue: 0, duration: 24, delay: -2 },
  { left: 78, top: 22, size: 144, opacity: 0.22, hue: 1, duration: 22, delay: -8 },
  { left: 24, top: 72, size: 156, opacity: 0.26, hue: 2, duration: 26, delay: -5 },
  { left: 66, top: 66, size: 124, opacity: 0.2, hue: 0, duration: 20, delay: -9 },
  { left: 90, top: 52, size: 132, opacity: 0.18, hue: 1, duration: 18, delay: -4 },
];

export function HeroParticles() {
  return (
    <div className={styles.particlesLayer} aria-hidden="true">
      {glowDots.map((glow, index) => {
        const style = {
          "--particle-left": `${glow.left}%`,
          "--particle-top": `${glow.top}%`,
          "--particle-size": `${glow.size}px`,
          "--particle-opacity": glow.opacity,
          "--particle-duration": `${glow.duration}s`,
          "--particle-delay": `${glow.delay}s`,
        } as CSSProperties;

        const toneClass =
          glow.hue === 0
            ? styles.toneCyan
            : glow.hue === 1
              ? styles.toneBlue
              : styles.tonePurple;

        return <span key={`glow-${index}`} className={`${styles.glowDot} ${toneClass}`} style={style} />;
      })}

      {particles.map((particle, index) => {
        const style = {
          "--particle-left": `${particle.left}%`,
          "--particle-top": `${particle.top}%`,
          "--particle-size": `${particle.size}px`,
          "--particle-opacity": particle.opacity,
          "--particle-duration": `${particle.duration}s`,
          "--particle-delay": `${particle.delay}s`,
          "--particle-drift-x": `${particle.driftX}px`,
        } as CSSProperties;

        const toneClass =
          particle.hue === 0
            ? styles.toneCyan
            : particle.hue === 1
              ? styles.toneBlue
              : particle.hue === 2
                ? styles.tonePurple
                : styles.toneWhite;

        return <span key={`particle-${index}`} className={`${styles.particle} ${toneClass}`} style={style} />;
      })}
    </div>
  );
}
