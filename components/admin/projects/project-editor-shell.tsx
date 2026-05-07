import type { ProjectStatus } from "@prisma/client";

import { ProjectEditorForm } from "@/components/admin/projects/project-editor-form";

type ProjectEditorShellProps = {
  mode: "new" | "edit";
  title: string;
  description: string;
  values: {
    id?: string;
    title: string;
    contentJson: string;
    slug: string;
    summary: string | null;
    featuredImage: string | null;
    status: ProjectStatus;
    publishedAt: Date | null;
    clientName: string | null;
    industry: string | null;
    stack: string | null;
    year: string | null;
    externalUrl: string | null;
    featured: boolean;
    seoTitle?: string | null;
    seoDescription?: string | null;
    canonicalUrl?: string | null;
    ogTitle?: string | null;
    ogDescription?: string | null;
    ogImage?: string | null;
    twitterTitle?: string | null;
    twitterDescription?: string | null;
    twitterImage?: string | null;
    robotsIndex: boolean;
    robotsFollow: boolean;
  };
};

export function ProjectEditorShell({ mode, title, description, values }: ProjectEditorShellProps) {
  return <ProjectEditorForm mode={mode} title={title} description={description} values={values} />;
}
