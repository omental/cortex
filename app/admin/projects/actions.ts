"use server";

import { ProjectStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";

import { getCurrentUser } from "@/lib/auth";
import {
  createProject as createProjectRecord,
  deleteProjectById as deleteProjectRecord,
  getProjectById,
  getProjects,
  type ProjectInput,
  updateProject as updateProjectRecord,
} from "@/lib/projects";

export { getProjectById, getProjects };

export type ProjectActionState = {
  success: boolean;
  message: string;
  errors?: {
    title?: string;
    slug?: string;
    form?: string;
  };
  projectId?: string;
  slug?: string;
  status?: ProjectStatus;
};

export type DeleteProjectActionState = {
  success: boolean;
  message: string;
};

const initialState: ProjectActionState = {
  success: false,
  message: "",
};

const initialDeleteState: DeleteProjectActionState = {
  success: false,
  message: "",
};

function parseRequestedStatus(intent: FormDataEntryValue | null, selectedStatus: string) {
  if (intent === "publish") {
    return ProjectStatus.PUBLISHED;
  }

  if (selectedStatus === ProjectStatus.PUBLISHED) {
    return ProjectStatus.PUBLISHED;
  }

  if (selectedStatus === ProjectStatus.ARCHIVED) {
    return ProjectStatus.ARCHIVED;
  }

  return ProjectStatus.DRAFT;
}

export async function saveProjectAction(
  _previousState: ProjectActionState = initialState,
  formData: FormData,
): Promise<ProjectActionState> {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return {
      success: false,
      message: "Your session has expired. Please log in again.",
      errors: {
        form: "Authentication is required to save projects.",
      },
    };
  }

  const selectedStatus = formData.get("status")?.toString() || ProjectStatus.DRAFT;
  const id = formData.get("id")?.toString().trim() || undefined;
  const title = formData.get("title")?.toString().trim() || "";
  const slug = formData.get("slug")?.toString().trim() || "";
  const summary = formData.get("summary")?.toString() || "";
  const contentJson = formData.get("contentJson")?.toString() || "";
  const featuredImage = formData.get("featuredImage")?.toString() || "";
  const publishedAt = formData.get("publishedAt")?.toString() || "";
  const clientName = formData.get("clientName")?.toString() || "";
  const industry = formData.get("industry")?.toString() || "";
  const stack = formData.get("stack")?.toString() || "";
  const year = formData.get("year")?.toString() || "";
  const externalUrl = formData.get("externalUrl")?.toString() || "";
  const featured = formData.get("featured") === "on";
  const seoTitle = formData.get("seoTitle")?.toString() || "";
  const seoDescription = formData.get("seoDescription")?.toString() || "";
  const canonicalUrl = formData.get("canonicalUrl")?.toString() || "";
  const ogTitle = formData.get("ogTitle")?.toString() || "";
  const ogDescription = formData.get("ogDescription")?.toString() || "";
  const ogImage = formData.get("ogImage")?.toString() || "";
  const twitterTitle = formData.get("twitterTitle")?.toString() || "";
  const twitterDescription = formData.get("twitterDescription")?.toString() || "";
  const twitterImage = formData.get("twitterImage")?.toString() || "";
  const robotsIndex = formData.get("robotsIndex") === "on";
  const robotsFollow = formData.get("robotsFollow") === "on";
  const status = parseRequestedStatus(formData.get("intent"), selectedStatus);

  if (!title) {
    return {
      success: false,
      message: "Please add a title before saving.",
      errors: {
        title: "Title is required.",
      },
    };
  }

  try {
    const payload: ProjectInput = {
      title,
      slug,
      summary,
      contentJson,
      featuredImage,
      publishedAt,
      clientName,
      industry,
      stack,
      year,
      externalUrl,
      featured,
      seoTitle,
      seoDescription,
      canonicalUrl,
      ogTitle,
      ogDescription,
      ogImage,
      twitterTitle,
      twitterDescription,
      twitterImage,
      robotsIndex,
      robotsFollow,
      status,
    };

    const project = id ? await updateProjectRecord({ id, ...payload }) : await createProjectRecord(payload);

    revalidatePath("/admin");
    revalidatePath("/admin/projects");
    revalidatePath("/admin/projects/new");
    revalidatePath(`/admin/projects/${project.id}/edit`);
    revalidatePath("/projects");
    revalidatePath(`/projects/${project.slug}`);

    return {
      success: true,
      message: status === ProjectStatus.PUBLISHED ? "Project published successfully." : "Draft saved successfully.",
      projectId: project.id,
      slug: project.slug,
      status: project.status,
    };
  } catch (error) {
    return {
      success: false,
      message: "Unable to save the project right now.",
      errors: {
        form: error instanceof Error ? error.message : "Unknown error while saving the project.",
      },
    };
  }
}

export async function deleteProjectAction(
  _previousState: DeleteProjectActionState = initialDeleteState,
  formData: FormData,
): Promise<DeleteProjectActionState> {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return {
      success: false,
      message: "Your session has expired. Please log in again.",
    };
  }

  const id = formData.get("id")?.toString().trim();

  if (!id) {
    return {
      success: false,
      message: "Missing project id for deletion.",
    };
  }

  try {
    const result = await deleteProjectRecord(id);

    revalidatePath("/admin");
    revalidatePath("/admin/projects");
    revalidatePath(`/admin/projects/${id}/edit`);
    revalidatePath("/projects");

    if (!result.success) {
      return {
        success: false,
        message: "This project no longer exists.",
      };
    }

    return {
      success: true,
      message: "Project deleted successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Unable to delete the project right now.",
    };
  }
}
