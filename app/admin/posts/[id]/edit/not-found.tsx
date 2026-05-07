import Link from "next/link";

export default function AdminEditPostNotFound() {
  return (
    <section className="rounded-[28px] border border-slate-200 bg-white p-10 text-center shadow-sm">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-950">Post not found</h1>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600">
        The requested post could not be found. It may have been removed or the identifier may be incorrect.
      </p>
      <div className="mt-6">
        <Link
          href="/admin/posts"
          className="inline-flex rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
        >
          Back to posts
        </Link>
      </div>
    </section>
  );
}
