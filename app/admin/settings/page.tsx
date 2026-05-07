import { AdminPageHeader } from "@/components/admin/layout/admin-page-header";
import { SiteSettingsForm } from "@/components/admin/settings/site-settings-form";
import { getSiteSettings } from "@/lib/site-settings";

export default async function AdminSettingsPage() {
  const settings = await getSiteSettings();

  return (
    <div>
      <AdminPageHeader
        eyebrow="Platform"
        title="Settings"
        description="Manage the core site identity and canonical URL details that power public metadata."
      />
      <SiteSettingsForm
        values={{
          siteName: settings?.siteName ?? "Tuntubuntu",
          siteUrl: settings?.siteUrl ?? "https://example.com",
          logo: settings?.logo ?? "",
          favicon: settings?.favicon ?? "",
          defaultLanguage: settings?.defaultLanguage ?? "en",
        }}
      />
    </div>
  );
}
