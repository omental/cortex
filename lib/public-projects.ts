import { ProjectStatus, type Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";

export type PublicProjectListItem = {
  id: string;
  slug: string;
  title: string;
  summary: string | null;
  featuredImage: string | null;
  year: string | null;
  industry: string | null;
  featured: boolean;
  publishedAt: Date | null;
  updatedAt: Date;
};

export type PublicProjectRecord = {
  id: string;
  slug: string;
  title: string;
  summary: string | null;
  contentJson: Prisma.JsonValue;
  featuredImage: string | null;
  clientName: string | null;
  industry: string | null;
  stack: string | null;
  year: string | null;
  externalUrl: string | null;
  featured: boolean;
  publishedAt: Date | null;
  updatedAt: Date;
  seoTitle: string | null;
  seoDescription: string | null;
  canonicalUrl: string | null;
  ogTitle: string | null;
  ogDescription: string | null;
  ogImage: string | null;
  twitterTitle: string | null;
  twitterDescription: string | null;
  twitterImage: string | null;
  robotsIndex: boolean;
  robotsFollow: boolean;
};

function sortPublishedProjects<T extends { publishedAt: Date | null; updatedAt: Date; featured: boolean }>(projects: T[]) {
  return projects.sort((left, right) => {
    if (left.featured !== right.featured) {
      return left.featured ? -1 : 1;
    }

    const leftTimestamp = left.publishedAt?.getTime() ?? left.updatedAt.getTime();
    const rightTimestamp = right.publishedAt?.getTime() ?? right.updatedAt.getTime();

    return rightTimestamp - leftTimestamp;
  });
}

export async function getPublishedProjects() {
  const projects = await prisma.project.findMany({
    where: {
      status: ProjectStatus.PUBLISHED,
    },
    select: {
      id: true,
      slug: true,
      title: true,
      summary: true,
      featuredImage: true,
      year: true,
      industry: true,
      featured: true,
      publishedAt: true,
      updatedAt: true,
    },
  });

  return sortPublishedProjects(projects) satisfies PublicProjectListItem[];
}

export async function getPublishedProjectBySlug(slug: string) {
  return prisma.project.findFirst({
    where: {
      slug,
      status: ProjectStatus.PUBLISHED,
    },
    select: {
      id: true,
      slug: true,
      title: true,
      summary: true,
      contentJson: true,
      featuredImage: true,
      clientName: true,
      industry: true,
      stack: true,
      year: true,
      externalUrl: true,
      featured: true,
      publishedAt: true,
      updatedAt: true,
      seoTitle: true,
      seoDescription: true,
      canonicalUrl: true,
      ogTitle: true,
      ogDescription: true,
      ogImage: true,
      twitterTitle: true,
      twitterDescription: true,
      twitterImage: true,
      robotsIndex: true,
      robotsFollow: true,
    },
  }) satisfies Promise<PublicProjectRecord | null>;
}
