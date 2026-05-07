import { prisma } from "@/lib/prisma";

export type SiteSettingsRecord = {
  id: string;
  siteName: string;
  siteUrl: string;
  logo: string | null;
  favicon: string | null;
  defaultLanguage: string | null;
};

export type SiteSettingsInput = {
  siteName: string;
  siteUrl: string;
  logo?: string;
  favicon?: string;
  defaultLanguage?: string;
};

function normalizeOptionalString(value: string | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

function normalizeRequiredUrl(value: string) {
  return value.trim().replace(/\/$/, "");
}

export async function getSiteSettings() {
  return prisma.siteSettings.findFirst({
    orderBy: {
      createdAt: "asc",
    },
    select: {
      id: true,
      siteName: true,
      siteUrl: true,
      logo: true,
      favicon: true,
      defaultLanguage: true,
    },
  }) satisfies Promise<SiteSettingsRecord | null>;
}

export async function saveSiteSettings(input: SiteSettingsInput) {
  const existing = await prisma.siteSettings.findFirst({
    orderBy: {
      createdAt: "asc",
    },
    select: {
      id: true,
    },
  });

  const data = {
    siteName: input.siteName.trim(),
    siteUrl: normalizeRequiredUrl(input.siteUrl),
    logo: normalizeOptionalString(input.logo),
    favicon: normalizeOptionalString(input.favicon),
    defaultLanguage: normalizeOptionalString(input.defaultLanguage),
  };

  if (existing) {
    return prisma.siteSettings.update({
      where: { id: existing.id },
      data,
      select: {
        id: true,
        siteName: true,
        siteUrl: true,
        logo: true,
        favicon: true,
        defaultLanguage: true,
      },
    });
  }

  return prisma.siteSettings.create({
    data,
    select: {
      id: true,
      siteName: true,
      siteUrl: true,
      logo: true,
      favicon: true,
      defaultLanguage: true,
    },
  });
}
