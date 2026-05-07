import { type Prisma, type Project, ProjectStatus } from "@prisma/client";

import { parseTiptapContentForPrisma } from "@/lib/editor-content";
import { slugify } from "@/lib/posts";
import { prisma } from "@/lib/prisma";

export type ProjectListItem = Pick<
  Project,
  "id" | "title" | "slug" | "status" | "publishedAt" | "featured" | "year" | "createdAt" | "updatedAt"
>;

export type ProjectEditorRecord = Pick<
  Project,
  | "id"
  | "title"
  | "slug"
  | "summary"
  | "contentJson"
  | "featuredImage"
  | "status"
  | "publishedAt"
  | "clientName"
  | "industry"
  | "stack"
  | "year"
  | "externalUrl"
  | "featured"
  | "seoTitle"
  | "seoDescription"
  | "canonicalUrl"
  | "ogTitle"
  | "ogDescription"
  | "ogImage"
  | "twitterTitle"
  | "twitterDescription"
  | "twitterImage"
  | "robotsIndex"
  | "robotsFollow"
>;

export type ProjectInput = {
  id?: string;
  title: string;
  slug?: string;
  summary?: string;
  contentJson: string;
  featuredImage?: string;
  publishedAt?: string;
  clientName?: string;
  industry?: string;
  stack?: string;
  year?: string;
  externalUrl?: string;
  featured: boolean;
  seoTitle?: string;
  seoDescription?: string;
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  robotsIndex: boolean;
  robotsFollow: boolean;
  status: ProjectStatus;
};

function normalizeOptionalString(value: string | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

function parseOptionalDate(value: string | undefined) {
  const trimmed = value?.trim();

  if (!trimmed) {
    return null;
  }

  const date = new Date(trimmed);
  return Number.isNaN(date.getTime()) ? null : date;
}

export async function generateUniqueProjectSlug(title: string, providedSlug?: string, projectId?: string) {
  const baseSlug = slugify(providedSlug?.trim() || title) || "untitled-project";
  let candidate = baseSlug;
  let suffix = 1;

  while (true) {
    const existing = await prisma.project.findUnique({
      where: { slug: candidate },
      select: { id: true },
    });

    if (!existing || existing.id === projectId) {
      return candidate;
    }

    candidate = `${baseSlug}-${suffix}`;
    suffix += 1;
  }
}

export async function getProjects(query?: string) {
  const search = query?.trim();
  const where: Prisma.ProjectWhereInput = search
    ? {
        OR: [
          { title: { contains: search, mode: "insensitive" } },
          { slug: { contains: search, mode: "insensitive" } },
          { clientName: { contains: search, mode: "insensitive" } },
        ],
      }
    : {};

  return prisma.project.findMany({
    where,
    orderBy: [{ updatedAt: "desc" }],
    select: {
      id: true,
      title: true,
      slug: true,
      status: true,
      publishedAt: true,
      featured: true,
      year: true,
      createdAt: true,
      updatedAt: true,
    },
  }) satisfies Promise<ProjectListItem[]>;
}

export async function getProjectById(id: string) {
  return prisma.project.findUnique({
    where: { id },
    select: {
      id: true,
      title: true,
      slug: true,
      summary: true,
      contentJson: true,
      featuredImage: true,
      status: true,
      publishedAt: true,
      clientName: true,
      industry: true,
      stack: true,
      year: true,
      externalUrl: true,
      featured: true,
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
  }) satisfies Promise<ProjectEditorRecord | null>;
}

export async function createProject(input: ProjectInput) {
  const slug = await generateUniqueProjectSlug(input.title, input.slug);
  const requestedPublishedAt = parseOptionalDate(input.publishedAt);
  const publishedAt =
    input.status === ProjectStatus.PUBLISHED ? requestedPublishedAt ?? new Date() : requestedPublishedAt;

  return prisma.project.create({
    data: {
      title: input.title.trim(),
      slug,
      summary: normalizeOptionalString(input.summary),
      contentJson: parseTiptapContentForPrisma(input.contentJson),
      featuredImage: normalizeOptionalString(input.featuredImage),
      status: input.status,
      publishedAt,
      clientName: normalizeOptionalString(input.clientName),
      industry: normalizeOptionalString(input.industry),
      stack: normalizeOptionalString(input.stack),
      year: normalizeOptionalString(input.year),
      externalUrl: normalizeOptionalString(input.externalUrl),
      featured: input.featured,
      seoTitle: normalizeOptionalString(input.seoTitle),
      seoDescription: normalizeOptionalString(input.seoDescription),
      canonicalUrl: normalizeOptionalString(input.canonicalUrl),
      ogTitle: normalizeOptionalString(input.ogTitle),
      ogDescription: normalizeOptionalString(input.ogDescription),
      ogImage: normalizeOptionalString(input.ogImage),
      twitterTitle: normalizeOptionalString(input.twitterTitle),
      twitterDescription: normalizeOptionalString(input.twitterDescription),
      twitterImage: normalizeOptionalString(input.twitterImage),
      robotsIndex: input.robotsIndex,
      robotsFollow: input.robotsFollow,
    },
    select: {
      id: true,
      slug: true,
      status: true,
      publishedAt: true,
    },
  });
}

export async function updateProject(input: ProjectInput & { id: string }) {
  const slug = await generateUniqueProjectSlug(input.title, input.slug, input.id);
  const existing = await prisma.project.findUnique({
    where: { id: input.id },
    select: { publishedAt: true },
  });

  if (!existing) {
    throw new Error("Project not found.");
  }

  const requestedPublishedAt = parseOptionalDate(input.publishedAt);
  const nextPublishedAt =
    input.status === ProjectStatus.PUBLISHED
      ? requestedPublishedAt ?? existing.publishedAt ?? new Date()
      : requestedPublishedAt;

  return prisma.project.update({
    where: { id: input.id },
    data: {
      title: input.title.trim(),
      slug,
      summary: normalizeOptionalString(input.summary),
      contentJson: parseTiptapContentForPrisma(input.contentJson),
      featuredImage: normalizeOptionalString(input.featuredImage),
      status: input.status,
      publishedAt: nextPublishedAt,
      clientName: normalizeOptionalString(input.clientName),
      industry: normalizeOptionalString(input.industry),
      stack: normalizeOptionalString(input.stack),
      year: normalizeOptionalString(input.year),
      externalUrl: normalizeOptionalString(input.externalUrl),
      featured: input.featured,
      seoTitle: normalizeOptionalString(input.seoTitle),
      seoDescription: normalizeOptionalString(input.seoDescription),
      canonicalUrl: normalizeOptionalString(input.canonicalUrl),
      ogTitle: normalizeOptionalString(input.ogTitle),
      ogDescription: normalizeOptionalString(input.ogDescription),
      ogImage: normalizeOptionalString(input.ogImage),
      twitterTitle: normalizeOptionalString(input.twitterTitle),
      twitterDescription: normalizeOptionalString(input.twitterDescription),
      twitterImage: normalizeOptionalString(input.twitterImage),
      robotsIndex: input.robotsIndex,
      robotsFollow: input.robotsFollow,
    },
    select: {
      id: true,
      slug: true,
      status: true,
      publishedAt: true,
    },
  });
}

export async function deleteProjectById(id: string) {
  const existing = await prisma.project.findUnique({
    where: { id },
    select: { id: true },
  });

  if (!existing) {
    return { success: false as const, notFound: true as const };
  }

  await prisma.project.delete({
    where: { id },
  });

  return { success: true as const, notFound: false as const };
}
