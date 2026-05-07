import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { Figtree } from "next/font/google";
import { Poppins } from "next/font/google";

import { HeroParticles } from "@/components/home/hero-particles";
import { HeroShowcase } from "@/components/home/hero-showcase";
import styles from "@/components/home/hero.module.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["600"],
});

const navItems = [
  { label: "Home", href: "/" as Route, type: "route" as const },
  { label: "About", href: "#about", type: "anchor" as const },
  { label: "Services", href: "/services" as Route, type: "route" as const },
  { label: "Projects", href: "/projects" as Route, type: "route" as const },
];

const partnerLogos = [
  { src: "/brand-logo-1.png", alt: "Partner logo 1", width: 152, height: 36 },
  { src: "/brand-logo-2.png", alt: "Partner logo 2", width: 152, height: 36 },
  { src: "/brand-logo-3.png", alt: "Partner logo 3", width: 152, height: 36 },
  { src: "/brand-logo-4.png", alt: "Partner logo 4", width: 152, height: 36 },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={styles.arrowIcon}>
      <path d="M6 10h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M10.5 5.5 15 10l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={styles.starIcon}>
      <path
        d="m10 1.8 2.44 4.94 5.46.79-3.95 3.85.93 5.44L10 14.23l-4.88 2.57.93-5.44L2.1 7.53l5.46-.79L10 1.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

function HeroNavbar() {
  return (
    <header className={styles.navbar}>
      <Link href="/" className={styles.brand}>
        <Image
          src="/hero-logo.png"
          alt="Cortexx"
          width={186}
          height={55}
          priority
          className={styles.brandLogo}
        />
      </Link>

      <nav className={styles.navLinks} aria-label="Primary">
        {navItems.map((item, index) =>
          item.type === "anchor" ? (
            <a
              key={item.label}
              href={item.href}
              className={index === 0 ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink}
            >
              {item.label}
            </a>
          ) : (
            <Link
              key={item.label}
              href={item.href}
              className={index === 0 ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink}
            >
              {item.label}
            </Link>
          ),
        )}
      </nav>

      <Link href={"/contact" as Route} className={styles.demoButton}>
        <span className={styles.buttonTextWrap} aria-hidden="true">
          <span className={styles.buttonText}>Contact</span>
          <span className={styles.buttonTextHover}>Contact</span>
        </span>
        <span className={styles.srOnly}>Contact</span>
        <span className={styles.demoIconWrap}>
          <ArrowIcon />
        </span>
      </Link>
    </header>
  );
}

export function Hero() {
  return (
    <section className={styles.heroSection}>
      <div className={styles.backgroundImageLayer} aria-hidden="true" />
      <HeroParticles />
      <div className={styles.backgroundLayer} aria-hidden="true" />
      <div className={styles.noiseLayer} aria-hidden="true" />
      <div className={styles.leftGlow} aria-hidden="true" />
      <div className={styles.centerGlow} aria-hidden="true" />
      <div className={styles.rightGlow} aria-hidden="true" />

      <div className={styles.container}>
        <HeroNavbar />

        <div className={styles.content}>
          <div className={styles.badge}>
            <span className={styles.badgePill}>New</span>
            <span className={styles.badgeText}>Product Insights</span>
          </div>

          <h1 className={`${styles.heading} ${styles.headingGradient} ${poppins.className}`}>
            Powering Businesses With
            <br />
            Technology That Works
          </h1>

          <p className={styles.subtitle}>
            SaaS development, AI integration, websites, and apps—designed, built, and delivered.
          </p>

          <div className={styles.actions}>
            <Link href="/start-a-project" className={styles.primaryButton}>
              <span className={`${styles.buttonTextWrap} ${figtree.className}`} aria-hidden="true">
                <span className={styles.buttonText}>Start A Project</span>
                <span className={styles.buttonTextHover}>Start A Project</span>
              </span>
              <span className={styles.srOnly}>Start A Project</span>
              <span className={styles.primaryIconWrap}>
                <ArrowIcon />
              </span>
            </Link>
            <Link href={"/contact" as Route} className={styles.secondaryButton}>
              <span className={`${styles.buttonTextWrap} ${figtree.className}`} aria-hidden="true">
                <span className={styles.buttonText}>Contact</span>
                <span className={styles.buttonTextHover}>Contact</span>
              </span>
              <span className={styles.srOnly}>Contact</span>
            </Link>
          </div>

          <div className={styles.ratingRow}>
            <div className={styles.stars} aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, index) => (
                <StarIcon key={index} />
              ))}
            </div>
            <p className={styles.ratingText}>5.0 Ratings For 10,000+ Feedbacks</p>
          </div>

          <div className={styles.logoMarquee} aria-label="Trusted by partners">
            <div className={styles.logoTrack}>
              {[...partnerLogos, ...partnerLogos].map((logo, index) => (
                <div key={`${logo.src}-${index}`} className={styles.logoItem}>
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={logo.width}
                    height={logo.height}
                    className={styles.logoImage}
                  />
                </div>
              ))}
            </div>
          </div>

          <HeroShowcase />
        </div>
      </div>
    </section>
  );
}
