import { prisma } from "@/lib/prisma";

export type GlobalSeoSettingsRecord = {
  id: string;
  metaTitleTemplate: string | null;
  defaultMetaDescription: string | null;
  defaultOgImage: string | null;
  defaultTwitterImage: string | null;
  robotsIndex: boolean;
  robotsFollow: boolean;
};

export type GlobalSeoSettingsInput = {
  metaTitleTemplate?: string;
  defaultMetaDescription?: string;
  defaultOgImage?: string;
  defaultTwitterImage?: string;
  robotsIndex: boolean;
  robotsFollow: boolean;
};

function normalizeOptionalString(value: string | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

export async function getGlobalSeoSettings() {
  return prisma.globalSeoSettings.findFirst({
    orderBy: {
      createdAt: "asc",
    },
    select: {
      id: true,
      metaTitleTemplate: true,
      defaultMetaDescription: true,
      defaultOgImage: true,
      defaultTwitterImage: true,
      robotsIndex: true,
      robotsFollow: true,
    },
  }) satisfies Promise<GlobalSeoSettingsRecord | null>;
}

export async function saveGlobalSeoSettings(input: GlobalSeoSettingsInput) {
  const existing = await prisma.globalSeoSettings.findFirst({
    orderBy: {
      createdAt: "asc",
    },
    select: {
      id: true,
    },
  });

  const data = {
    metaTitleTemplate: normalizeOptionalString(input.metaTitleTemplate),
    defaultMetaDescription: normalizeOptionalString(input.defaultMetaDescription),
    defaultOgImage: normalizeOptionalString(input.defaultOgImage),
    defaultTwitterImage: normalizeOptionalString(input.defaultTwitterImage),
    robotsIndex: input.robotsIndex,
    robotsFollow: input.robotsFollow,
  };

  if (existing) {
    return prisma.globalSeoSettings.update({
      where: { id: existing.id },
      data,
      select: {
        id: true,
        metaTitleTemplate: true,
        defaultMetaDescription: true,
        defaultOgImage: true,
        defaultTwitterImage: true,
        robotsIndex: true,
        robotsFollow: true,
      },
    });
  }

  return prisma.globalSeoSettings.create({
    data,
    select: {
      id: true,
      metaTitleTemplate: true,
      defaultMetaDescription: true,
      defaultOgImage: true,
      defaultTwitterImage: true,
      robotsIndex: true,
      robotsFollow: true,
    },
  });
}
