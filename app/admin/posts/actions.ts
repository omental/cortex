"use server";

import { PostStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";

import { getCurrentUser } from "@/lib/auth";
import {
  createPost as createPostRecord,
  deletePostById as deletePostRecord,
  getPostById,
  getPosts,
  type PostInput,
  updatePost as updatePostRecord,
} from "@/lib/posts";

export { getPostById, getPosts };
export async function createPost(input: PostInput) {
  return createPostRecord(input);
}

export async function updatePost(input: PostInput & { id: string }) {
  return updatePostRecord(input);
}

export type PostActionState = {
  success: boolean;
  message: string;
  errors?: {
    title?: string;
    slug?: string;
    form?: string;
  };
  postId?: string;
  slug?: string;
  status?: PostStatus;
};

export type DeletePostActionState = {
  success: boolean;
  message: string;
};

const initialState: PostActionState = {
  success: false,
  message: "",
};

const initialDeleteState: DeletePostActionState = {
  success: false,
  message: "",
};

function parseRequestedStatus(intent: FormDataEntryValue | null, selectedStatus: string) {
  if (intent === "publish") {
    return PostStatus.PUBLISHED;
  }

  if (selectedStatus === PostStatus.PUBLISHED) {
    return PostStatus.PUBLISHED;
  }

  if (selectedStatus === PostStatus.ARCHIVED) {
    return PostStatus.ARCHIVED;
  }

  return PostStatus.DRAFT;
}

export async function savePostAction(
  _previousState: PostActionState = initialState,
  formData: FormData,
): Promise<PostActionState> {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return {
      success: false,
      message: "Your session has expired. Please log in again.",
      errors: {
        form: "Authentication is required to save posts.",
      },
    };
  }

  const selectedStatus = formData.get("status")?.toString() || PostStatus.DRAFT;
  const id = formData.get("id")?.toString().trim() || undefined;
  const title = formData.get("title")?.toString().trim() || "";
  const slug = formData.get("slug")?.toString().trim() || "";
  const contentJson = formData.get("contentJson")?.toString() || "";
  const publishedAt = formData.get("publishedAt")?.toString() || "";
  const excerpt = formData.get("excerpt")?.toString() || "";
  const featuredImage = formData.get("featuredImage")?.toString() || "";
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
    const payload = {
      title,
      authorId: currentUser.id,
      slug,
      contentJson,
      publishedAt,
      excerpt,
      featuredImage,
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

    const post = id ? await updatePostRecord({ id, ...payload }) : await createPostRecord(payload);

    revalidatePath("/admin");
    revalidatePath("/admin/posts");
    revalidatePath("/admin/posts/new");
    revalidatePath(`/admin/posts/${post.id}/edit`);

    return {
      success: true,
      message: status === PostStatus.PUBLISHED ? "Post published successfully." : "Draft saved successfully.",
      postId: post.id,
      slug: post.slug,
      status: post.status,
    };
  } catch (error) {
    return {
      success: false,
      message: "Unable to save the post right now.",
      errors: {
        form: error instanceof Error ? error.message : "Unknown error while saving the post.",
      },
    };
  }
}

export async function deletePostAction(
  _previousState: DeletePostActionState = initialDeleteState,
  formData: FormData,
): Promise<DeletePostActionState> {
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
      message: "Missing post id for deletion.",
    };
  }

  try {
    const result = await deletePostRecord(id);

    revalidatePath("/admin");
    revalidatePath("/admin/posts");
    revalidatePath(`/admin/posts/${id}/edit`);

    if (!result.success) {
      return {
        success: false,
        message: "This post no longer exists.",
      };
    }

    return {
      success: true,
      message: "Post deleted successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Unable to delete the post right now.",
    };
  }
}
