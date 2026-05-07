import type { Metadata } from "next";
import Link from "next/link";

import { PostCard } from "@/components/public/blog/post-card";
import { getGlobalSeoSettings } from "@/lib/global-seo";
import { buildBlogIndexMetadata } from "@/lib/public-metadata";
import { getPublishedPosts } from "@/lib/public-posts";
import { getSiteSettings } from "@/lib/site-settings";

export async function generateMetadata(): Promise<Metadata> {
  const [siteSettings, globalSeoSettings] = await Promise.all([getSiteSettings(), getGlobalSeoSettings()]);
  return buildBlogIndexMetadata({ siteSettings, globalSeoSettings });
}

export default async function BlogIndexPage() {
  const [posts, siteSettings] = await Promise.all([getPublishedPosts(), getSiteSettings()]);

  return (
    <main className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.12),transparent_30%),linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)]" />
      <div className="absolute inset-0 -z-10 bg-grid bg-[size:42px_42px] [mask-image:linear-gradient(to_bottom,white,transparent)]" />

      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="max-w-3xl space-y-5">
          <span className="inline-flex rounded-full border border-slate-200 bg-white/90 px-4 py-1.5 text-sm font-medium text-slate-600 shadow-sm">
            {siteSettings?.siteName ?? "Tuntubuntu"} Journal
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Essays, product notes, and published stories.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-600">
            A clean public reading surface for the posts managed in the Tuntubuntu CMS.
          </p>
        </div>

        {posts.length === 0 ? (
          <section className="mt-14 rounded-[36px] border border-dashed border-slate-300 bg-white/80 p-10 shadow-sm backdrop-blur">
            <div className="max-w-2xl space-y-4">
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-slate-500">No published posts yet</p>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-950">The blog is ready when the first story is.</h2>
              <p className="text-base leading-8 text-slate-600">
                Publish a post from the admin editor and it will appear here automatically with its featured media and structured content.
              </p>
              <Link
                href="/admin/posts/new"
                className="inline-flex items-center rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                Write the first post
              </Link>
            </div>
          </section>
        ) : (
          <section className="mt-14 grid gap-8 lg:grid-cols-2">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </section>
        )}
      </section>
    </main>
  );
}
