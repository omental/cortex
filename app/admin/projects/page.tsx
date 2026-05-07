import Link from "next/link";
import { Search } from "lucide-react";

import { getProjects } from "@/app/admin/projects/actions";
import { AdminPageHeader } from "@/components/admin/layout/admin-page-header";
import { DeleteProjectButton } from "@/components/admin/projects/delete-project-button";
import { ProjectStatusBadge } from "@/components/admin/projects/project-status-badge";
import { formatAdminDate } from "@/lib/format";

type AdminProjectsPageProps = {
  searchParams?: Promise<{
    q?: string;
  }>;
};

export default async function AdminProjectsPage({ searchParams }: AdminProjectsPageProps) {
  const params = (await searchParams) ?? {};
  const query = params.q?.trim() ?? "";
  const projects = await getProjects(query);

  return (
    <div>
      <AdminPageHeader
        eyebrow="Content"
        title="Projects"
        description="Manage published case studies, portfolio entries, and richer project narratives from the same CMS foundation."
        actions={[{ label: "New Project", href: "/admin/projects/new" }]}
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
                placeholder="Search by title, slug, or client"
                className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
              />
            </label>
          </form>
          <p className="text-sm text-slate-500">
            {projects.length} {projects.length === 1 ? "project" : "projects"}
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="pt-6">
            <section className="rounded-[24px] border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
              <h2 className="text-xl font-semibold tracking-tight text-slate-950">No projects yet</h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                Create your first project to publish case studies, client work, or portfolio entries with the same editor stack as posts.
              </p>
              <Link
                href="/admin/projects/new"
                className="mt-5 inline-flex rounded-full bg-slate-950 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                Create project
              </Link>
            </section>
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-3">
              <thead>
                <tr className="text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  <th className="px-4 py-2">Title</th>
                  <th className="px-4 py-2">Slug</th>
                  <th className="px-4 py-2">Status</th>
                  <th className="px-4 py-2">Featured</th>
                  <th className="px-4 py-2">Year</th>
                  <th className="px-4 py-2">Published Date</th>
                  <th className="px-4 py-2">Updated At</th>
                  <th className="px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project.id} className="rounded-[24px] bg-slate-50 text-sm text-slate-700">
                    <td className="rounded-l-[24px] px-4 py-4">
                      <div>
                        <p className="font-medium text-slate-950">{project.title}</p>
                        <p className="mt-1 text-xs uppercase tracking-[0.16em] text-slate-500">Project</p>
                      </div>
                    </td>
                    <td className="px-4 py-4 font-mono text-xs text-slate-500">{project.slug}</td>
                    <td className="px-4 py-4"><ProjectStatusBadge status={project.status} /></td>
                    <td className="px-4 py-4">{project.featured ? "Featured" : "Standard"}</td>
                    <td className="px-4 py-4">{project.year || "—"}</td>
                    <td className="px-4 py-4">{formatAdminDate(project.publishedAt)}</td>
                    <td className="px-4 py-4">{formatAdminDate(project.updatedAt)}</td>
                    <td className="rounded-r-[24px] px-4 py-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          href={`/admin/projects/${project.id}/edit`}
                          className="inline-flex rounded-full border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
                        >
                          Edit
                        </Link>
                        <DeleteProjectButton projectId={project.id} projectTitle={project.title} />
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
