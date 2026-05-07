import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PostContentRenderer } from "@/components/public/blog/post-content-renderer";
import { PostHeader } from "@/components/public/blog/post-header";
import { getGlobalSeoSettings } from "@/lib/global-seo";
import { buildBlogPostMetadata } from "@/lib/public-metadata";
import { getPublishedPostBySlug } from "@/lib/public-posts";
import { getSiteSettings } from "@/lib/site-settings";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const [post, siteSettings, globalSeoSettings] = await Promise.all([
    getPublishedPostBySlug(slug),
    getSiteSettings(),
    getGlobalSeoSettings(),
  ]);

  if (!post) {
    return {
      title: "Post not found",
    };
  }

  return buildBlogPostMetadata({ post, siteSettings, globalSeoSettings });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.08),transparent_30%),linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)]" />

      <article className="mx-auto max-w-5xl px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mb-10">
          <Link href="/blog" className="text-sm font-medium text-slate-500 transition hover:text-slate-950">
            Back to blog
          </Link>
        </div>

        <PostHeader
          title={post.title}
          excerpt={post.excerpt}
          publishedAt={post.publishedAt}
          updatedAt={post.updatedAt}
          featuredImage={post.featuredImage}
        />

        <div className="mt-14 rounded-[36px] border border-slate-200/80 bg-white px-6 py-8 shadow-[0_24px_80px_-50px_rgba(15,23,42,0.45)] sm:px-10 sm:py-10 lg:px-14 lg:py-14">
          <PostContentRenderer content={post.contentJson} />
        </div>
      </article>
    </main>
  );
}
