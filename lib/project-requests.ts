import { ProjectRequestStatus, type Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";

export type ProjectRequestInput = {
  fullName: string;
  email: string;
  company?: string;
  projectTitle: string;
  projectType: string;
  projectDescription: string;
  mainGoal: string;
  timeline: string;
  budgetRange: string;
  existingUrl?: string;
  featuresNeeded?: string;
  currentChallenges?: string;
  preferredTechStack?: string;
  referralSource?: string;
  source?: string;
  ipAddress?: string;
  userAgent?: string;
};

export async function createProjectRequest(input: ProjectRequestInput) {
  return prisma.projectRequest.create({
    data: {
      fullName: input.fullName,
      email: input.email,
      company: input.company || null,
      projectTitle: input.projectTitle,
      projectType: input.projectType,
      projectDescription: input.projectDescription,
      mainGoal: input.mainGoal,
      timeline: input.timeline,
      budgetRange: input.budgetRange,
      existingUrl: input.existingUrl || null,
      featuresNeeded: input.featuresNeeded || null,
      currentChallenges: input.currentChallenges || null,
      preferredTechStack: input.preferredTechStack || null,
      referralSource: input.referralSource || null,
      source: input.source || "start_project_page",
      ipAddress: input.ipAddress || null,
      userAgent: input.userAgent || null,
    },
  });
}

export async function getProjectRequests(query?: string) {
  const trimmedQuery = query?.trim();
  const where: Prisma.ProjectRequestWhereInput | undefined = trimmedQuery
    ? {
        OR: [
          { fullName: { contains: trimmedQuery, mode: "insensitive" } },
          { email: { contains: trimmedQuery, mode: "insensitive" } },
          { company: { contains: trimmedQuery, mode: "insensitive" } },
          { projectTitle: { contains: trimmedQuery, mode: "insensitive" } },
          { projectType: { contains: trimmedQuery, mode: "insensitive" } },
          { projectDescription: { contains: trimmedQuery, mode: "insensitive" } },
          { mainGoal: { contains: trimmedQuery, mode: "insensitive" } },
          { timeline: { contains: trimmedQuery, mode: "insensitive" } },
          { budgetRange: { contains: trimmedQuery, mode: "insensitive" } },
        ],
      }
    : undefined;

  return prisma.projectRequest.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });
}

export async function updateProjectRequestStatus(id: string, status: ProjectRequestStatus) {
  return prisma.projectRequest.update({
    where: { id },
    data: { status },
  });
}
