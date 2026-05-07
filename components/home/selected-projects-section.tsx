import Link from "next/link";
import { Poppins, Figtree } from "next/font/google";

import { getPublishedProjects } from "@/lib/public-projects";
import { SelectedProjectsStack } from "@/components/home/selected-projects-stack";
import styles from "@/components/home/selected-projects-section.module.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600"],
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["600"],
});

export async function SelectedProjectsSection() {
  const projects = (await getPublishedProjects()).slice(0, 3);

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.headingWrap}>
          <span className={`${styles.eyebrow} ${poppins.className}`}>Portfolio</span>
          <h2 className={`${styles.title} ${poppins.className}`}>Selected Projects</h2>
        </div>

        <div className={styles.buttonWrap}>
          <Link href="/projects" className={styles.portfolioButton}>
            <span className={`${styles.buttonTextWrap} ${figtree.className}`} aria-hidden="true">
              <span className={styles.buttonText}>View Portfolio</span>
              <span className={styles.buttonTextHover}>View Portfolio</span>
            </span>
            <span className={styles.srOnly}>View Portfolio</span>
          </Link>
        </div>

        {projects.length > 0 ? <SelectedProjectsStack projects={projects} /> : null}
      </div>
    </section>
  );
}
