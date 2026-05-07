import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";

import styles from "@/components/home/home-header.module.css";

type HomeHeaderProps = {
  active?: "home" | "services" | "projects";
};

const navItems = [
  { label: "Home", href: "/" as Route, type: "route" as const, active: "home" as const },
  { label: "About", href: "/#about" as Route, type: "route" as const },
  { label: "Services", href: "/services" as Route, type: "route" as const, active: "services" as const },
  { label: "Projects", href: "/projects" as Route, type: "route" as const, active: "projects" as const },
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

export function HomeHeader({ active = "home" }: HomeHeaderProps) {
  return (
    <div className={styles.shell}>
      <header className={styles.navbar}>
        <Link href="/" className={styles.brand}>
          <Image src="/hero-logo.png" alt="Cortexx" width={186} height={55} priority className={styles.brandLogo} />
        </Link>

        <nav className={styles.navLinks} aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={item.active === active ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink}
            >
              {item.label}
            </Link>
          ))}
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
    </div>
  );
}
