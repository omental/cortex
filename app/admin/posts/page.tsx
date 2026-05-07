import Link from "next/link";
import { Search } from "lucide-react";

import { getPosts } from "@/app/admin/posts/actions";
import { AdminPageHeader } from "@/components/admin/layout/admin-page-header";
import { DeletePostButton } from "@/components/admin/posts/delete-post-button";
import { PostEmptyState } from "@/components/admin/posts/post-empty-state";
import { PostStatusBadge } from "@/components/admin/posts/post-status-badge";
import { formatAdminDate } from "@/lib/format";

type AdminPostsPageProps = {
  searchParams?: Promise<{
    q?: string;
  }>;
};

export default async function AdminPostsPage({ searchParams }: AdminPostsPageProps) {
  const params = (await searchParams) ?? {};
  const query = params.q?.trim() ?? "";
  const posts = await getPosts(query);

  return (
    <div>
      <AdminPageHeader
        eyebrow="Content"
        title="Posts"
        description="Manage drafts and published entries from a clean editorial index designed for future workflow depth."
        actions={[{ label: "New Post", href: "/admin/posts/new" }]}
      />

      <section className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <form className="w-full max-w-md">
            <label className="flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 shadow-sm">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="search"
                name="q"
                defaultValue={query}
                placeholder="Search by title or slug"
                className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
              />
            </label>
          </form>
          <p className="text-sm text-slate-500">
            {posts.length} {posts.length === 1 ? "post" : "posts"}
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="pt-6">
            <PostEmptyState searchQuery={query} />
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-3">
              <thead>
                <tr className="text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  <th className="px-4 py-2">Title</th>
                  <th className="px-4 py-2">Slug</th>
                  <th className="px-4 py-2">Status</th>
                  <th className="px-4 py-2">Published Date</th>
                  <th className="px-4 py-2">Created At</th>
                  <th className="px-4 py-2">Updated At</th>
                  <th className="px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => (
                  <tr key={post.id} className="rounded-[24px] bg-slate-50 text-sm text-slate-700">
                    <td className="rounded-l-[24px] px-4 py-4">
                      <div>
                        <p className="font-medium text-slate-950">{post.title}</p>
                        <p className="mt-1 text-xs uppercase tracking-[0.16em] text-slate-500">Post</p>
                      </div>
                    </td>
                    <td className="px-4 py-4 font-mono text-xs text-slate-500">{post.slug}</td>
                    <td className="px-4 py-4">
                      <PostStatusBadge status={post.status} />
                    </td>
                    <td className="px-4 py-4">{formatAdminDate(post.publishedAt)}</td>
                    <td className="px-4 py-4">{formatAdminDate(post.createdAt)}</td>
                    <td className="px-4 py-4">{formatAdminDate(post.updatedAt)}</td>
                    <td className="rounded-r-[24px] px-4 py-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          href={`/admin/posts/${post.id}/edit`}
                          className="inline-flex rounded-full border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
                        >
                          Edit
                        </Link>
                        <DeletePostButton postId={post.id} postTitle={post.title} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
