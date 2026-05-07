"use server";

import { ContactSubmissionStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";

import { getCurrentUser } from "@/lib/auth";
import { getContactSubmissions, updateContactSubmissionStatus } from "@/lib/contact-submissions";

export { getContactSubmissions };

function parseStatus(value: string) {
  switch (value) {
    case ContactSubmissionStatus.REVIEWED:
      return ContactSubmissionStatus.REVIEWED;
    case ContactSubmissionStatus.REPLIED:
      return ContactSubmissionStatus.REPLIED;
    case ContactSubmissionStatus.ARCHIVED:
      return ContactSubmissionStatus.ARCHIVED;
    default:
      return ContactSubmissionStatus.NEW;
  }
}

export async function updateContactSubmissionStatusAction(formData: FormData): Promise<void> {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    throw new Error("Your session has expired. Please log in again.");
  }

  const id = formData.get("id")?.toString().trim();
  const status = parseStatus(formData.get("status")?.toString() || ContactSubmissionStatus.NEW);

  if (!id) {
    throw new Error("Missing contact submission id.");
  }

  await updateContactSubmissionStatus(id, status);

  revalidatePath("/admin");
  revalidatePath("/admin/contact-submissions");
}
