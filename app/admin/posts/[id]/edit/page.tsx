import { notFound } from "next/navigation";

import { getPostById } from "@/app/admin/posts/actions";
import { PostEditorShell } from "@/components/admin/posts/post-editor-shell";
import { serializeTiptapContent } from "@/lib/editor-content";

type AdminEditPostPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function AdminEditPostPage({ params }: AdminEditPostPageProps) {
  const { id } = await params;
  const post = await getPostById(id);

  if (!post) {
    notFound();
  }

  return (
    <PostEditorShell
      mode="edit"
      title={post.title}
      description="This edit shell keeps the final publishing layout stable while richer editing workflows are added later."
      values={{
        id: post.id,
        title: post.title,
        contentJson: serializeTiptapContent(post.contentJson),
        slug: post.slug,
        status: post.status,
        publishedAt: post.publishedAt,
        featuredImage: post.featuredImage,
        excerpt: post.excerpt,
        seoTitle: post.seoTitle,
        seoDescription: post.seoDescription,
        canonicalUrl: post.canonicalUrl,
        ogTitle: post.ogTitle,
        ogDescription: post.ogDescription,
        ogImage: post.ogImage,
        twitterTitle: post.twitterTitle,
        twitterDescription: post.twitterDescription,
        twitterImage: post.twitterImage,
        robotsIndex: post.robotsIndex,
        robotsFollow: post.robotsFollow,
      }}
    />
  );
}
