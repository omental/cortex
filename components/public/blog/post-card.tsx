import Link from "next/link";

import type { PublicPostListItem } from "@/lib/public-posts";
import { formatPublicDate } from "@/lib/format";

export function PostCard({ post }: { post: PublicPostListItem }) {
  return (
    <article className="group overflow-hidden rounded-[32px] border border-slate-200/80 bg-white shadow-[0_20px_60px_-40px_rgba(15,23,42,0.45)] transition hover:-translate-y-0.5 hover:shadow-[0_28px_70px_-40px_rgba(15,23,42,0.5)]">
      <Link href={`/blog/${post.slug}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden bg-[linear-gradient(180deg,#f8fafc_0%,#e2e8f0_100%)]">
          {post.featuredImage ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.featuredImage}
                alt={post.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent" />
            </>
          ) : (
            <div className="flex h-full items-end bg-[radial-gradient(circle_at_top_left,rgba(14,165,233,0.16),transparent_40%),linear-gradient(180deg,#f8fafc_0%,#ffffff_100%)] p-6">
              <span className="inline-flex rounded-full border border-slate-200 bg-white/90 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                Published post
              </span>
            </div>
          )}
        </div>
      </Link>
      <div className="space-y-4 p-6 sm:p-7">
        <p className="text-sm font-medium text-slate-500">{formatPublicDate(post.publishedAt ?? post.updatedAt)}</p>
        <div className="space-y-3">
          <Link href={`/blog/${post.slug}`} className="block">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950 transition group-hover:text-slate-700">
              {post.title}
            </h2>
          </Link>
          <p className="line-clamp-3 text-base leading-8 text-slate-600">
            {post.excerpt || "Read the full article for the complete story and richer editorial detail."}
          </p>
        </div>
        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center rounded-full border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
        >
          Read more
        </Link>
      </div>
    </article>
  );
}
