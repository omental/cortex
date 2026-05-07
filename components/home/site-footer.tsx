import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { Inter, Poppins } from "next/font/google";
import { CalendarDays, Dribbble, Instagram, Layers3, Linkedin, MessageSquareText, Twitter } from "lucide-react";

import styles from "@/components/home/site-footer.module.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400"],
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600"],
});

const serviceLinks = [
  { label: "SaaS Platforms", href: "/services/saas-platforms" },
  { label: "AI Integration", href: "/services/ai-integration" },
  { label: "Websites", href: "/services/websites" },
  { label: "Apps", href: "/services/apps" },
];

const companyLinks = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

const contactItems = [
  { icon: MessageSquareText, label: "Project Inquiry", href: "/contact" },
  { icon: CalendarDays, label: "Discovery Call", href: "/contact" },
  { icon: Layers3, label: "Remote Collaboration", href: "/contact" },
];

const socialLinks = [
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Dribbble, label: "Dribbble", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
];

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.panel}>
        <div className={styles.brandBlock}>
          <Link href="/" className={styles.logoLink}>
            <Image src="/footer-logo.png" alt="Tuntu Buntu" width={282} height={90} className={styles.logo} />
          </Link>
          <p className={`${styles.tagline} ${inter.className}`}>Powering Businesses with Technology That Works</p>

          <div className={styles.socials}>
            {socialLinks.map(({ icon: Icon, label, href }) => (
              <a key={label} href={href} aria-label={label} className={styles.socialLink}>
                <Icon size={14} strokeWidth={1.85} />
              </a>
            ))}
          </div>
        </div>

        <div className={styles.linksGrid}>
          <div className={styles.column}>
            <h3 className={`${styles.columnTitle} ${poppins.className}`}>Services</h3>
            <ul className={styles.linkList}>
              {serviceLinks.map((item) => (
                <li key={item.label}>
                  <Link href={item.href as Route} className={`${styles.footerLink} ${inter.className}`}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.column}>
            <h3 className={`${styles.columnTitle} ${poppins.className}`}>Company</h3>
            <ul className={styles.linkList}>
              {companyLinks.map((item) => (
                <li key={item.label}>
                  <Link href={item.href as Route} className={`${styles.footerLink} ${inter.className}`}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.column}>
            <h3 className={`${styles.columnTitle} ${poppins.className}`}>Connect</h3>
            <ul className={styles.linkList}>
              {contactItems.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <Link href={href as Route} className={`${styles.contactLink} ${inter.className}`}>
                    <Icon size={14} strokeWidth={1.85} />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className={styles.wordmarkWrap}>
        <Image
          src="/footer-wordmark-bg.png"
          alt="Tuntu Buntu wordmark"
          width={1439}
          height={379}
          className={styles.wordmark}
        />
      </div>

      <div className={`${styles.copyright} ${inter.className}`}>&copy; 2026 Tuntu Buntu. All rights reserved.</div>
    </footer>
  );
}
