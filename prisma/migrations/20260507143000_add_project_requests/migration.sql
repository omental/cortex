-- CreateEnum
CREATE TYPE "ProjectRequestStatus" AS ENUM ('NEW', 'REVIEWED', 'CONTACTED', 'ARCHIVED');

-- CreateTable
CREATE TABLE "ProjectRequest" (
    "id" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "company" TEXT,
    "projectTitle" TEXT NOT NULL,
    "projectType" TEXT NOT NULL,
    "projectDescription" TEXT NOT NULL,
    "mainGoal" TEXT NOT NULL,
    "timeline" TEXT NOT NULL,
    "budgetRange" TEXT NOT NULL,
    "existingUrl" TEXT,
    "featuresNeeded" TEXT,
    "currentChallenges" TEXT,
    "preferredTechStack" TEXT,
    "referralSource" TEXT,
    "status" "ProjectRequestStatus" NOT NULL DEFAULT 'NEW',
    "source" TEXT NOT NULL DEFAULT 'start_project_page',
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ProjectRequest_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ProjectRequest_status_createdAt_idx" ON "ProjectRequest"("status", "createdAt");

-- CreateIndex
CREATE INDEX "ProjectRequest_email_idx" ON "ProjectRequest"("email");

-- CreateIndex
CREATE INDEX "ProjectRequest_projectType_createdAt_idx" ON "ProjectRequest"("projectType", "createdAt");

-- CreateIndex
CREATE INDEX "ProjectRequest_source_createdAt_idx" ON "ProjectRequest"("source", "createdAt");
