"use server";

import { revalidatePath } from "next/cache";

import { saveSiteSettings } from "@/lib/site-settings";

export type SiteSettingsActionState = {
  success: boolean;
  message: string;
  errors?: {
    siteName?: string;
    siteUrl?: string;
    form?: string;
  };
};

const initialState: SiteSettingsActionState = {
  success: false,
  message: "",
};

export async function saveSiteSettingsAction(
  _previousState: SiteSettingsActionState = initialState,
  formData: FormData,
): Promise<SiteSettingsActionState> {
  const siteName = formData.get("siteName")?.toString().trim() || "";
  const siteUrl = formData.get("siteUrl")?.toString().trim() || "";
  const logo = formData.get("logo")?.toString() || "";
  const favicon = formData.get("favicon")?.toString() || "";
  const defaultLanguage = formData.get("defaultLanguage")?.toString() || "";

  if (!siteName) {
    return {
      success: false,
      message: "Please add a site name.",
      errors: {
        siteName: "Site name is required.",
      },
    };
  }

  if (!siteUrl) {
    return {
      success: false,
      message: "Please add a site URL.",
      errors: {
        siteUrl: "Site URL is required.",
      },
    };
  }

  try {
    new URL(siteUrl);
  } catch {
    return {
      success: false,
      message: "Please enter a valid site URL.",
      errors: {
        siteUrl: "Use a full URL like https://example.com.",
      },
    };
  }

  try {
    await saveSiteSettings({
      siteName,
      siteUrl,
      logo,
      favicon,
      defaultLanguage,
    });

    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath("/admin/settings");

    return {
      success: true,
      message: "Site settings saved successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message: "Unable to save site settings right now.",
      errors: {
        form: error instanceof Error ? error.message : "Unknown error while saving site settings.",
      },
    };
  }
}
