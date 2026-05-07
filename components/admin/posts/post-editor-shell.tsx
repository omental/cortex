import type { PostStatus } from "@prisma/client";

import { PostEditorForm } from "@/components/admin/posts/post-editor-form";

type PostEditorShellProps = {
  mode: "new" | "edit";
  title: string;
  description: string;
  values: {
    id?: string;
    title: string;
    contentJson: string;
    slug: string;
    status: PostStatus;
    publishedAt: Date | null;
    featuredImage: string | null;
    excerpt: string | null;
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

export function PostEditorShell({ mode, title, description, values }: PostEditorShellProps) {
  return <PostEditorForm mode={mode} title={title} description={description} values={values} />;
}
