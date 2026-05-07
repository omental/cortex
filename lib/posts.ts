import { type Post, PostStatus, type Prisma } from "@prisma/client";

import { parseTiptapContentForPrisma } from "@/lib/editor-content";
import { prisma } from "@/lib/prisma";

export type PostListItem = Pick<
  Post,
  "id" | "title" | "slug" | "status" | "publishedAt" | "createdAt" | "updatedAt"
>;

export type PostEditorRecord = Pick<
  Post,
  | "id"
  | "title"
  | "slug"
  | "contentJson"
  | "status"
  | "publishedAt"
  | "featuredImage"
  | "excerpt"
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

export type PostInput = {
  id?: string;
  title: string;
  authorId?: string;
  slug?: string;
  contentJson: string;
  publishedAt?: string;
  excerpt?: string;
  featuredImage?: string;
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
  status: PostStatus;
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

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function generateUniquePostSlug(title: string, providedSlug?: string, postId?: string) {
  const baseSlug = slugify(providedSlug?.trim() || title) || "untitled-post";
  let candidate = baseSlug;
  let suffix = 1;

  while (true) {
    const existing = await prisma.post.findUnique({
      where: { slug: candidate },
      select: { id: true },
    });

    if (!existing || existing.id === postId) {
      return candidate;
    }

    candidate = `${baseSlug}-${suffix}`;
    suffix += 1;
  }
}

export async function getPosts(query?: string) {
  const search = query?.trim();
  const where: Prisma.PostWhereInput = search
    ? {
        OR: [
          { title: { contains: search, mode: "insensitive" } },
          { slug: { contains: search, mode: "insensitive" } },
        ],
      }
    : {};

  return prisma.post.findMany({
    where,
    orderBy: [{ updatedAt: "desc" }],
    select: {
      id: true,
      title: true,
      slug: true,
      status: true,
      publishedAt: true,
      createdAt: true,
      updatedAt: true,
    },
  }) satisfies Promise<PostListItem[]>;
}

export async function getPostById(id: string) {
  return prisma.post.findUnique({
    where: { id },
    select: {
      id: true,
      title: true,
      slug: true,
      contentJson: true,
      status: true,
      publishedAt: true,
      featuredImage: true,
      excerpt: true,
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
  }) satisfies Promise<PostEditorRecord | null>;
}

export async function createPost(input: PostInput) {
  if (!input.authorId) {
    throw new Error("An authenticated user is required to create a post.");
  }

  const slug = await generateUniquePostSlug(input.title, input.slug);
  const status = input.status;
  const requestedPublishedAt = parseOptionalDate(input.publishedAt);
  const publishedAt = status === PostStatus.PUBLISHED ? requestedPublishedAt ?? new Date() : requestedPublishedAt;

  return prisma.post.create({
    data: {
      title: input.title.trim(),
      slug,
      contentJson: parseTiptapContentForPrisma(input.contentJson),
      excerpt: normalizeOptionalString(input.excerpt),
      featuredImage: normalizeOptionalString(input.featuredImage),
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
      status,
      publishedAt,
      authorId: input.authorId,
    },
    select: {
      id: true,
      slug: true,
      status: true,
      publishedAt: true,
    },
  });
}

export async function updatePost(input: PostInput & { id: string }) {
  const slug = await generateUniquePostSlug(input.title, input.slug, input.id);
  const existing = await prisma.post.findUnique({
    where: { id: input.id },
    select: { publishedAt: true },
  });

  if (!existing) {
    throw new Error("Post not found.");
  }

  const requestedPublishedAt = parseOptionalDate(input.publishedAt);
  const nextPublishedAt =
    input.status === PostStatus.PUBLISHED
      ? requestedPublishedAt ?? existing.publishedAt ?? new Date()
      : requestedPublishedAt;

  return prisma.post.update({
    where: { id: input.id },
    data: {
      title: input.title.trim(),
      slug,
      contentJson: parseTiptapContentForPrisma(input.contentJson),
      excerpt: normalizeOptionalString(input.excerpt),
      featuredImage: normalizeOptionalString(input.featuredImage),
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
      status: input.status,
      publishedAt: nextPublishedAt,
    },
    select: {
      id: true,
      slug: true,
      status: true,
      publishedAt: true,
    },
  });
}

export async function deletePostById(id: string) {
  const existing = await prisma.post.findUnique({
    where: { id },
    select: { id: true },
  });

  if (!existing) {
    return { success: false as const, notFound: true as const };
  }

  await prisma.post.delete({
    where: { id },
  });

  return { success: true as const, notFound: false as const };
}
