import Link from "next/link";

import { HomeHeader } from "@/components/home/home-header";
import { PostContentRenderer } from "@/components/public/blog/post-content-renderer";
import { ProjectDetails } from "@/components/public/projects/project-details";
import { ProjectReveal } from "@/components/public/projects/project-reveal";
import { formatPublicDate } from "@/lib/format";
import type { PublicProjectListItem, PublicProjectRecord } from "@/lib/public-projects";

import styles from "@/components/public/projects/project-single-page.module.css";

type ProjectSinglePageProps = {
  project: PublicProjectRecord;
  nextProject?: PublicProjectListItem | null;
};

function buildMetaPills(project: PublicProjectRecord) {
  const publishedLabel = formatPublicDate(project.publishedAt ?? project.updatedAt);

  return [
    publishedLabel ? { label: "Published", value: publishedLabel } : null,
    project.featured ? { label: "Spotlight", value: "Featured case study" } : null,
    project.externalUrl ? { label: "Live", value: "External project available" } : null,
  ].filter(Boolean) as Array<{ label: string; value: string }>;
}

export function ProjectSinglePage({ project, nextProject }: ProjectSinglePageProps) {
  const metaPills = buildMetaPills(project);

  return (
    <main className={styles.page}>
      <article className={styles.container}>
        <HomeHeader active="projects" />

        <ProjectReveal>
          <Link href="/projects" className={styles.backLink}>
            <span aria-hidden="true">←</span>
            <span>Back to projects</span>
          </Link>
        </ProjectReveal>

        <section className={styles.hero}>
          <div className={styles.heroTop}>
            <ProjectReveal className={styles.heroContent} delay={0.04}>
              <div className={styles.eyebrowRow}>
                <span className={styles.eyebrow}>Case Study</span>
                {project.featured ? <span className={styles.status}>Featured</span> : null}
              </div>

              <h1 className={styles.title}>{project.title}</h1>

              {project.summary ? <p className={styles.summary}>{project.summary}</p> : null}

              {metaPills.length > 0 ? (
                <div className={styles.metaRow}>
                  {metaPills.map((pill) => (
                    <span key={`${pill.label}-${pill.value}`} className={styles.metaPill}>
                      <span className={styles.metaLabel}>{pill.label}</span>
                      <span>{pill.value}</span>
                    </span>
                  ))}
                </div>
              ) : null}
            </ProjectReveal>

            <ProjectReveal className={styles.heroMedia} delay={0.12} distance={36}>
              <div className={styles.heroImageWrap}>
                {project.featuredImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={project.featuredImage} alt={project.title} className={styles.heroImage} />
                ) : (
                  <div className={styles.heroPlaceholder} aria-hidden="true" />
                )}
                <div className={styles.heroImageOverlay} aria-hidden="true" />
              </div>
            </ProjectReveal>
          </div>

          <ProjectReveal className={styles.detailsWrap} delay={0.18}>
            <ProjectDetails
              clientName={project.clientName}
              industry={project.industry}
              stack={project.stack}
              year={project.year}
              externalUrl={project.externalUrl}
            />
          </ProjectReveal>
        </section>

        <section className={styles.contentGrid}>
          <div className={styles.storyColumn}>
            {project.summary ? (
              <ProjectReveal className={`${styles.sectionCard}`} delay={0.02}>
                <div className={styles.sectionHeader}>
                  <span className={styles.sectionEyebrow}>Overview</span>
                  <h2 className={styles.sectionTitle}>What this project set out to do.</h2>
                </div>
                <p className={styles.sectionText}>{project.summary}</p>
              </ProjectReveal>
            ) : null}

            <ProjectReveal className={`${styles.storySurface}`} delay={0.08}>
              <div className={styles.contentHeader}>
                <span className={styles.contentLabel}>Expanded Story</span>
                <h2 className={styles.contentTitle}>Inside the concept, execution, and final outcome.</h2>
                <p className={styles.contentLead}>
                  The narrative below is rendered directly from the project content in the CMS, wrapped in a more
                  deliberate case-study presentation.
                </p>
              </div>

              <PostContentRenderer content={project.contentJson} />
            </ProjectReveal>
          </div>

          <div className={styles.sidebar}>
            {project.clientName || project.industry ? (
              <ProjectReveal className={styles.sidebarCard} delay={0.08}>
                <h3 className={styles.sidebarTitle}>Project snapshot</h3>
                <p className={styles.sidebarText}>
                  {project.clientName ? `Built for ${project.clientName}` : "Built as a premium project showcase"}
                  {project.industry ? ` in the ${project.industry} space.` : "."}
                </p>
              </ProjectReveal>
            ) : null}

            {project.stack ? (
              <ProjectReveal className={styles.sidebarCard} delay={0.14}>
                <h3 className={styles.sidebarTitle}>Technology direction</h3>
                <p className={styles.sidebarText}>
                  This case study highlights the stack and implementation choices behind the final experience.
                </p>
              </ProjectReveal>
            ) : null}

            <ProjectReveal className={styles.sidebarCard} delay={0.2}>
              <h3 className={styles.sidebarTitle}>Explore further</h3>
              <div className={styles.actionList}>
                {project.externalUrl ? (
                  <a href={project.externalUrl} target="_blank" rel="noreferrer" className={styles.actionButton}>
                    <span className={styles.actionTextWrap} aria-hidden="true">
                      <span className={styles.actionText}>Visit Project</span>
                      <span className={styles.actionTextHover}>Visit Project</span>
                    </span>
                    <span className={styles.srOnly}>Visit project</span>
                  </a>
                ) : (
                  <span className={styles.emptyState}>No external project link</span>
                )}

                <Link href="/projects" className={styles.ghostButton}>
                  Browse all projects
                </Link>
              </div>
            </ProjectReveal>
          </div>
        </section>

        {nextProject ? (
          <ProjectReveal className={styles.nextProject} delay={0.12}>
            <span className={styles.nextEyebrow}>Next Project</span>
            <Link href={`/projects/${nextProject.slug}`} className={styles.nextLink}>
              <h2 className={styles.nextTitle}>{nextProject.title}</h2>
              <div className={styles.nextMeta}>
                {nextProject.industry ? <span>{nextProject.industry}</span> : null}
                {nextProject.year ? <span>{nextProject.year}</span> : null}
                {nextProject.summary ? <span>{nextProject.summary}</span> : null}
              </div>
            </Link>
          </ProjectReveal>
        ) : null}
      </article>
    </main>
  );
}
