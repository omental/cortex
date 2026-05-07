import { ProjectStatus } from "@prisma/client";

import { ProjectEditorShell } from "@/components/admin/projects/project-editor-shell";
import { serializeTiptapContent } from "@/lib/editor-content";

export default function AdminNewProjectPage() {
  return (
    <ProjectEditorShell
      mode="new"
      title="New project"
      description="Capture the story, structure, and metadata of a project before the public portfolio evolves further."
      values={{
        id: undefined,
        title: "",
        contentJson: serializeTiptapContent(null),
        slug: "",
        summary: null,
        featuredImage: null,
        status: ProjectStatus.DRAFT,
        publishedAt: null,
        clientName: null,
        industry: null,
        stack: null,
        year: null,
        externalUrl: null,
        featured: false,
        seoTitle: null,
        seoDescription: null,
        canonicalUrl: null,
        ogTitle: null,
        ogDescription: null,
        ogImage: null,
        twitterTitle: null,
        twitterDescription: null,
        twitterImage: null,
        robotsIndex: true,
        robotsFollow: true,
      }}
    />
  );
}
