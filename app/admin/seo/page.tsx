import { AdminPageHeader } from "@/components/admin/layout/admin-page-header";
import { GlobalSeoForm } from "@/components/admin/settings/global-seo-form";
import { getGlobalSeoSettings } from "@/lib/global-seo";

export default async function AdminSeoPage() {
  const seoSettings = await getGlobalSeoSettings();

  return (
    <div>
      <AdminPageHeader
        eyebrow="Optimization"
        title="SEO"
        description="Set the site-wide metadata defaults that the public blog falls back to when posts omit their own SEO fields."
      />
      <GlobalSeoForm
        values={{
          metaTitleTemplate: seoSettings?.metaTitleTemplate ?? "%s | Tuntubuntu",
          defaultMetaDescription: seoSettings?.defaultMetaDescription ?? "",
          defaultOgImage: seoSettings?.defaultOgImage ?? "",
          defaultTwitterImage: seoSettings?.defaultTwitterImage ?? "",
          robotsIndex: seoSettings?.robotsIndex ?? true,
          robotsFollow: seoSettings?.robotsFollow ?? true,
        }}
      />
    </div>
  );
}
