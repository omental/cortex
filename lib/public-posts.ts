import { PostStatus, type Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";

export type PublicPostListItem = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  featuredImage: string | null;
  publishedAt: Date | null;
  updatedAt: Date;
};

export type PublicPostRecord = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  contentJson: Prisma.JsonValue;
  featuredImage: string | null;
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

function sortPublishedPosts<T extends { publishedAt: Date | null; updatedAt: Date }>(posts: T[]) {
  return posts.sort((left, right) => {
    const leftTimestamp = left.publishedAt?.getTime() ?? left.updatedAt.getTime();
    const rightTimestamp = right.publishedAt?.getTime() ?? right.updatedAt.getTime();

    return rightTimestamp - leftTimestamp;
  });
}

export async function getPublishedPosts() {
  const posts = await prisma.post.findMany({
    where: {
      status: PostStatus.PUBLISHED,
    },
    select: {
      id: true,
      slug: true,
      title: true,
      excerpt: true,
      featuredImage: true,
      publishedAt: true,
      updatedAt: true,
    },
  });

  return sortPublishedPosts(posts) satisfies PublicPostListItem[];
}

export async function getPublishedPostBySlug(slug: string) {
  return prisma.post.findFirst({
    where: {
      slug,
      status: PostStatus.PUBLISHED,
    },
    select: {
      id: true,
      slug: true,
      title: true,
      excerpt: true,
      contentJson: true,
      featuredImage: true,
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
  }) satisfies Promise<PublicPostRecord | null>;
}

export async function getPublicPostSlugs() {
  const posts = await prisma.post.findMany({
    where: {
      status: PostStatus.PUBLISHED,
    },
    select: {
      slug: true,
    },
  });

  return posts.map((post) => post.slug);
}

export async function getPublicSiteSettings() {
  return prisma.siteSettings.findFirst({
    orderBy: {
      createdAt: "asc",
    },
    select: {
      siteName: true,
      siteUrl: true,
    },
  }) satisfies Promise<{ siteName: string; siteUrl: string } | null>;
}
