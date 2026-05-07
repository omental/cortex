import Link from "next/link";
import { FilePenLine } from "lucide-react";

type PostEmptyStateProps = {
  searchQuery?: string;
};

export function PostEmptyState({ searchQuery }: PostEmptyStateProps) {
  const hasSearch = Boolean(searchQuery?.trim());

  return (
    <section className="rounded-[28px] border border-dashed border-slate-300 bg-white/90 p-10 text-center shadow-sm">
      <div className="mx-auto inline-flex rounded-2xl bg-slate-100 p-3 text-slate-700">
        <FilePenLine className="h-5 w-5" />
      </div>
      <h2 className="mt-4 text-xl font-semibold tracking-tight text-slate-950">
        {hasSearch ? "No posts match your search" : "No posts yet"}
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600">
        {hasSearch
          ? "Try a different title or slug keyword, or create a new post to start building your editorial library."
          : "Create your first post to establish the content workflow, publishing states, and future editor experience."}
      </p>
      <div className="mt-6">
        <Link
          href="/admin/posts/new"
          className="inline-flex items-center justify-center rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
        >
          New post
        </Link>
      </div>
    </section>
  );
}
