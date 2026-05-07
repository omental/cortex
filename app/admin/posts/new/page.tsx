import { PostStatus } from "@prisma/client";

import { PostEditorShell } from "@/components/admin/posts/post-editor-shell";
import { serializeTiptapContent } from "@/lib/editor-content";

export default function AdminNewPostPage() {
  return (
    <PostEditorShell
      mode="new"
      title="New post"
      description="Use this editor shell to shape content structure, publishing controls, and metadata workflows before the rich editor arrives."
      values={{
        id: undefined,
        title: "",
        contentJson: serializeTiptapContent(null),
        slug: "",
        status: PostStatus.DRAFT,
        publishedAt: null,
        featuredImage: null,
        excerpt: null,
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
