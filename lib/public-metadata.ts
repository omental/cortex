import type { Metadata } from "next";

import type { GlobalSeoSettingsRecord } from "@/lib/global-seo";
import type { PublicPostRecord } from "@/lib/public-posts";
import type { PublicProjectRecord } from "@/lib/public-projects";
import type { SiteSettingsRecord } from "@/lib/site-settings";

const FALLBACK_SITE_URL = "https://example.com";

function withAbsoluteUrl(candidate: string | null | undefined, siteUrl: string) {
  if (!candidate) {
    return undefined;
  }

  if (/^https?:\/\//i.test(candidate)) {
    return candidate;
  }

  return `${siteUrl}${candidate.startsWith("/") ? candidate : `/${candidate}`}`;
}

export function getResolvedSiteUrl(siteSettings: Pick<SiteSettingsRecord, "siteUrl"> | null) {
  return siteSettings?.siteUrl?.replace(/\/$/, "") || FALLBACK_SITE_URL;
}

export function applyMetaTitleTemplate(title: string, template: string | null | undefined) {
  if (!template?.trim()) {
    return title;
  }

  if (template.includes("%s")) {
    return template.replace(/%s/g, title);
  }

  if (template.includes("{title}")) {
    return template.replace(/\{title\}/g, title);
  }

  return `${title} | ${template}`;
}

export function buildBlogIndexMetadata({
  siteSettings,
  globalSeoSettings,
}: {
  siteSettings: SiteSettingsRecord | null;
  globalSeoSettings: GlobalSeoSettingsRecord | null;
}): Metadata {
  const siteUrl = getResolvedSiteUrl(siteSettings);
  const siteName = siteSettings?.siteName || "Tuntubuntu";
  const title = applyMetaTitleTemplate("Blog", globalSeoSettings?.metaTitleTemplate || siteName);
  const description =
    globalSeoSettings?.defaultMetaDescription || `Published stories and updates from ${siteName}.`;
  const canonical = `${siteUrl}/blog`;
  const ogImage = withAbsoluteUrl(globalSeoSettings?.defaultOgImage, siteUrl);
  const twitterImage = withAbsoluteUrl(globalSeoSettings?.defaultTwitterImage || globalSeoSettings?.defaultOgImage, siteUrl);

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: canonical,
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
    twitter: {
      card: twitterImage ? "summary_large_image" : "summary",
      title,
      description,
      images: twitterImage ? [twitterImage] : undefined,
    },
    robots: {
      index: globalSeoSettings?.robotsIndex ?? true,
      follow: globalSeoSettings?.robotsFollow ?? true,
    },
  };
}

export function buildBlogPostMetadata({
  post,
  siteSettings,
  globalSeoSettings,
}: {
  post: PublicPostRecord;
  siteSettings: SiteSettingsRecord | null;
  globalSeoSettings: GlobalSeoSettingsRecord | null;
}): Metadata {
  const siteUrl = getResolvedSiteUrl(siteSettings);
  const baseTitle = post.seoTitle || post.title;
  const title = applyMetaTitleTemplate(baseTitle, globalSeoSettings?.metaTitleTemplate);
  const description = post.seoDescription || post.excerpt || globalSeoSettings?.defaultMetaDescription || "";
  const canonical = post.canonicalUrl || `${siteUrl}/blog/${post.slug}`;
  const ogTitle = post.ogTitle || post.seoTitle || post.title;
  const ogDescription = post.ogDescription || post.seoDescription || post.excerpt || globalSeoSettings?.defaultMetaDescription || "";
  const ogImage = withAbsoluteUrl(post.ogImage || post.featuredImage || globalSeoSettings?.defaultOgImage, siteUrl);
  const twitterTitle = post.twitterTitle || post.seoTitle || post.title;
  const twitterDescription =
    post.twitterDescription || post.seoDescription || post.excerpt || globalSeoSettings?.defaultMetaDescription || "";
  const twitterImage = withAbsoluteUrl(
    post.twitterImage || post.ogImage || post.featuredImage || globalSeoSettings?.defaultTwitterImage || globalSeoSettings?.defaultOgImage,
    siteUrl,
  );

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      type: "article",
      url: canonical,
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
    twitter: {
      card: twitterImage ? "summary_large_image" : "summary",
      title: twitterTitle,
      description: twitterDescription,
      images: twitterImage ? [twitterImage] : undefined,
    },
    robots: {
      index: post.robotsIndex ?? globalSeoSettings?.robotsIndex ?? true,
      follow: post.robotsFollow ?? globalSeoSettings?.robotsFollow ?? true,
    },
  };
}

export function buildProjectsIndexMetadata({
  siteSettings,
  globalSeoSettings,
}: {
  siteSettings: SiteSettingsRecord | null;
  globalSeoSettings: GlobalSeoSettingsRecord | null;
}): Metadata {
  const siteUrl = getResolvedSiteUrl(siteSettings);
  const siteName = siteSettings?.siteName || "Tuntubuntu";
  const title = applyMetaTitleTemplate("Projects", globalSeoSettings?.metaTitleTemplate || siteName);
  const description =
    globalSeoSettings?.defaultMetaDescription || `Published project work and case studies from ${siteName}.`;
  const canonical = `${siteUrl}/projects`;
  const ogImage = withAbsoluteUrl(globalSeoSettings?.defaultOgImage, siteUrl);
  const twitterImage = withAbsoluteUrl(globalSeoSettings?.defaultTwitterImage || globalSeoSettings?.defaultOgImage, siteUrl);

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: canonical,
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
    twitter: {
      card: twitterImage ? "summary_large_image" : "summary",
      title,
      description,
      images: twitterImage ? [twitterImage] : undefined,
    },
    robots: {
      index: globalSeoSettings?.robotsIndex ?? true,
      follow: globalSeoSettings?.robotsFollow ?? true,
    },
  };
}

export function buildProjectPageMetadata({
  project,
  siteSettings,
  globalSeoSettings,
}: {
  project: PublicProjectRecord;
  siteSettings: SiteSettingsRecord | null;
  globalSeoSettings: GlobalSeoSettingsRecord | null;
}): Metadata {
  const siteUrl = getResolvedSiteUrl(siteSettings);
  const baseTitle = project.seoTitle || project.title;
  const title = applyMetaTitleTemplate(baseTitle, globalSeoSettings?.metaTitleTemplate);
  const description = project.seoDescription || project.summary || globalSeoSettings?.defaultMetaDescription || "";
  const canonical = project.canonicalUrl || `${siteUrl}/projects/${project.slug}`;
  const ogTitle = project.ogTitle || project.seoTitle || project.title;
  const ogDescription =
    project.ogDescription || project.seoDescription || project.summary || globalSeoSettings?.defaultMetaDescription || "";
  const ogImage = withAbsoluteUrl(project.ogImage || project.featuredImage || globalSeoSettings?.defaultOgImage, siteUrl);
  const twitterTitle = project.twitterTitle || project.seoTitle || project.title;
  const twitterDescription =
    project.twitterDescription || project.seoDescription || project.summary || globalSeoSettings?.defaultMetaDescription || "";
  const twitterImage = withAbsoluteUrl(
    project.twitterImage || project.ogImage || project.featuredImage || globalSeoSettings?.defaultTwitterImage || globalSeoSettings?.defaultOgImage,
    siteUrl,
  );

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      type: "article",
      url: canonical,
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
    twitter: {
      card: twitterImage ? "summary_large_image" : "summary",
      title: twitterTitle,
      description: twitterDescription,
      images: twitterImage ? [twitterImage] : undefined,
    },
    robots: {
      index: project.robotsIndex ?? globalSeoSettings?.robotsIndex ?? true,
      follow: project.robotsFollow ?? globalSeoSettings?.robotsFollow ?? true,
    },
  };
}
