"use server";

import { revalidatePath } from "next/cache";

import { saveGlobalSeoSettings } from "@/lib/global-seo";

export type GlobalSeoActionState = {
  success: boolean;
  message: string;
  errors?: {
    form?: string;
  };
};

const initialState: GlobalSeoActionState = {
  success: false,
  message: "",
};

export async function saveGlobalSeoSettingsAction(
  _previousState: GlobalSeoActionState = initialState,
  formData: FormData,
): Promise<GlobalSeoActionState> {
  const metaTitleTemplate = formData.get("metaTitleTemplate")?.toString() || "";
  const defaultMetaDescription = formData.get("defaultMetaDescription")?.toString() || "";
  const defaultOgImage = formData.get("defaultOgImage")?.toString() || "";
  const defaultTwitterImage = formData.get("defaultTwitterImage")?.toString() || "";
  const robotsIndex = formData.get("robotsIndex") === "on";
  const robotsFollow = formData.get("robotsFollow") === "on";

  try {
    await saveGlobalSeoSettings({
      metaTitleTemplate,
      defaultMetaDescription,
      defaultOgImage,
      defaultTwitterImage,
      robotsIndex,
      robotsFollow,
    });

    revalidatePath("/blog");
    revalidatePath("/admin/seo");

    return {
      success: true,
      message: "Global SEO settings saved successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message: "Unable to save global SEO settings right now.",
      errors: {
        form: error instanceof Error ? error.message : "Unknown error while saving global SEO settings.",
      },
    };
  }
}
