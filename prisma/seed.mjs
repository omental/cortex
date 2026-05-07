import "dotenv/config";
import { PrismaClient, UserRole, UserStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.user.upsert({
    where: { email: "admin@tuntubuntu.local" },
    update: {
      name: "Tuntubuntu Admin",
      role: UserRole.ADMIN,
      status: UserStatus.ACTIVE,
    },
    create: {
      name: "Tuntubuntu Admin",
      email: "admin@tuntubuntu.local",
      passwordHash: "$2b$12$6mHfZ8m4zQ4V7h0B6mR03O3T7s4Qx1H5iYfQ7A8G4T5x0lJm2rS4K",
      role: UserRole.ADMIN,
      status: UserStatus.ACTIVE,
    },
  });

  await prisma.siteSettings.upsert({
    where: { id: "site_settings_default" },
    update: {
      siteName: "Tuntubuntu",
      siteUrl: "http://localhost:3000",
      defaultLanguage: "en",
    },
    create: {
      id: "site_settings_default",
      siteName: "Tuntubuntu",
      siteUrl: "http://localhost:3000",
      defaultLanguage: "en",
    },
  });

  await prisma.globalSeoSettings.upsert({
    where: { id: "global_seo_settings_default" },
    update: {
      metaTitleTemplate: "%s | Tuntubuntu",
      defaultMetaDescription: "Tuntubuntu CMS default SEO configuration.",
      robotsIndex: true,
      robotsFollow: true,
    },
    create: {
      id: "global_seo_settings_default",
      metaTitleTemplate: "%s | Tuntubuntu",
      defaultMetaDescription: "Tuntubuntu CMS default SEO configuration.",
      robotsIndex: true,
      robotsFollow: true,
    },
  });

  console.log("Seeded default admin, site settings, and global SEO settings.");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error("Seed failed:", error);
    await prisma.$disconnect();
    process.exit(1);
  });
