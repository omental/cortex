"use server";

import { ProjectRequestStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";

import { getCurrentUser } from "@/lib/auth";
import { getProjectRequests, updateProjectRequestStatus } from "@/lib/project-requests";

export { getProjectRequests };

function parseStatus(value: string) {
  switch (value) {
    case ProjectRequestStatus.REVIEWED:
      return ProjectRequestStatus.REVIEWED;
    case ProjectRequestStatus.CONTACTED:
      return ProjectRequestStatus.CONTACTED;
    case ProjectRequestStatus.ARCHIVED:
      return ProjectRequestStatus.ARCHIVED;
    default:
      return ProjectRequestStatus.NEW;
  }
}

export async function updateProjectRequestStatusAction(formData: FormData): Promise<void> {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    throw new Error("Your session has expired. Please log in again.");
  }

  const id = formData.get("id")?.toString().trim();
  const status = parseStatus(formData.get("status")?.toString() || ProjectRequestStatus.NEW);

  if (!id) {
    throw new Error("Missing project request id.");
  }

  await updateProjectRequestStatus(id, status);

  revalidatePath("/admin");
  revalidatePath("/admin/project-requests");
}
