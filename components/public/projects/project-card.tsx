import Link from "next/link";

import { formatPublicDate } from "@/lib/format";
import type { PublicProjectListItem } from "@/lib/public-projects";

export function ProjectCard({ project }: { project: PublicProjectListItem }) {
  return (
    <article className="group overflow-hidden rounded-[32px] border border-slate-200/80 bg-white shadow-[0_20px_60px_-40px_rgba(15,23,42,0.45)] transition hover:-translate-y-0.5 hover:shadow-[0_28px_70px_-40px_rgba(15,23,42,0.5)]">
      <Link href={`/projects/${project.slug}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden bg-[linear-gradient(180deg,#f8fafc_0%,#e2e8f0_100%)]">
          {project.featuredImage ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={project.featuredImage} alt={project.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent" />
            </>
          ) : (
            <div className="flex h-full items-end bg-[radial-gradient(circle_at_top_left,rgba(14,165,233,0.16),transparent_40%),linear-gradient(180deg,#f8fafc_0%,#ffffff_100%)] p-6" />
          )}
          {project.featured ? (
            <div className="absolute left-5 top-5 inline-flex rounded-full border border-white/70 bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-700 shadow-sm">
              Featured
            </div>
          ) : null}
        </div>
      </Link>
      <div className="space-y-4 p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <span>{formatPublicDate(project.publishedAt ?? project.updatedAt)}</span>
          {project.year ? <span>{project.year}</span> : null}
        </div>
        <div className="space-y-3">
          <Link href={`/projects/${project.slug}`} className="block">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950 transition group-hover:text-slate-700">{project.title}</h2>
          </Link>
          <p className="line-clamp-3 text-base leading-8 text-slate-600">
            {project.summary || "A published project story with full implementation details and context."}
          </p>
        </div>
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center rounded-full border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
        >
          View project
        </Link>
      </div>
    </article>
  );
}
