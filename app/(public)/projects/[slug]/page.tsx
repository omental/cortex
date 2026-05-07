import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectSinglePage } from "@/components/public/projects/project-single-page";
import { getGlobalSeoSettings } from "@/lib/global-seo";
import { buildProjectPageMetadata } from "@/lib/public-metadata";
import { getPublishedProjectBySlug, getPublishedProjects } from "@/lib/public-projects";
import { getSiteSettings } from "@/lib/site-settings";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const [project, siteSettings, globalSeoSettings] = await Promise.all([
    getPublishedProjectBySlug(slug),
    getSiteSettings(),
    getGlobalSeoSettings(),
  ]);

  if (!project) {
    return {
      title: "Project not found",
    };
  }

  return buildProjectPageMetadata({ project, siteSettings, globalSeoSettings });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const [project, projects] = await Promise.all([getPublishedProjectBySlug(slug), getPublishedProjects()]);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((entry) => entry.slug === slug);
  const nextProject =
    currentIndex >= 0 && projects.length > 1 ? projects[(currentIndex + 1) % projects.length] : null;

  return <ProjectSinglePage project={project} nextProject={nextProject} />;
}
