import { ContactSubmissionStatus, type Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";

export type ContactSubmissionInput = {
  name: string;
  email: string;
  company?: string;
  serviceInterest?: string;
  budget?: string;
  message: string;
  source?: string;
  ipAddress?: string;
  userAgent?: string;
};

export async function createContactSubmission(input: ContactSubmissionInput) {
  return prisma.contactSubmission.create({
    data: {
      name: input.name,
      email: input.email,
      company: input.company || null,
      serviceInterest: input.serviceInterest || null,
      budget: input.budget || null,
      message: input.message,
      source: input.source || "contact_page",
      ipAddress: input.ipAddress || null,
      userAgent: input.userAgent || null,
    },
  });
}

export async function getContactSubmissions(query?: string) {
  const trimmedQuery = query?.trim();
  const where: Prisma.ContactSubmissionWhereInput | undefined = trimmedQuery
    ? {
        OR: [
          { name: { contains: trimmedQuery, mode: "insensitive" } },
          { email: { contains: trimmedQuery, mode: "insensitive" } },
          { company: { contains: trimmedQuery, mode: "insensitive" } },
          { serviceInterest: { contains: trimmedQuery, mode: "insensitive" } },
          { budget: { contains: trimmedQuery, mode: "insensitive" } },
          { message: { contains: trimmedQuery, mode: "insensitive" } },
        ],
      }
    : undefined;

  return prisma.contactSubmission.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });
}

export async function updateContactSubmissionStatus(id: string, status: ContactSubmissionStatus) {
  return prisma.contactSubmission.update({
    where: { id },
    data: { status },
  });
}
