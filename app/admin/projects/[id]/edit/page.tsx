import { notFound } from "next/navigation";

import { getProjectById } from "@/app/admin/projects/actions";
import { ProjectEditorShell } from "@/components/admin/projects/project-editor-shell";
import { serializeTiptapContent } from "@/lib/editor-content";

type AdminEditProjectPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function AdminEditProjectPage({ params }: AdminEditProjectPageProps) {
  const { id } = await params;
  const project = await getProjectById(id);

  if (!project) {
    notFound();
  }

  return (
    <ProjectEditorShell
      mode="edit"
      title={project.title}
      description="Refine the narrative, structure, and metadata for this project from the same CMS editing surface."
      values={{
        id: project.id,
        title: project.title,
        contentJson: serializeTiptapContent(project.contentJson),
        slug: project.slug,
        summary: project.summary,
        featuredImage: project.featuredImage,
        status: project.status,
        publishedAt: project.publishedAt,
        clientName: project.clientName,
        industry: project.industry,
        stack: project.stack,
        year: project.year,
        externalUrl: project.externalUrl,
        featured: project.featured,
        seoTitle: project.seoTitle,
        seoDescription: project.seoDescription,
        canonicalUrl: project.canonicalUrl,
        ogTitle: project.ogTitle,
        ogDescription: project.ogDescription,
        ogImage: project.ogImage,
        twitterTitle: project.twitterTitle,
        twitterDescription: project.twitterDescription,
        twitterImage: project.twitterImage,
        robotsIndex: project.robotsIndex,
        robotsFollow: project.robotsFollow,
      }}
    />
  );
}
