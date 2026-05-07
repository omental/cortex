import type { Metadata } from "next";
import Link from "next/link";

import { HomeHeader } from "@/components/home/home-header";
import { ProjectCard } from "@/components/public/projects/project-card";
import { getGlobalSeoSettings } from "@/lib/global-seo";
import { buildProjectsIndexMetadata } from "@/lib/public-metadata";
import { getPublishedProjects } from "@/lib/public-projects";
import { getSiteSettings } from "@/lib/site-settings";

export async function generateMetadata(): Promise<Metadata> {
  const [siteSettings, globalSeoSettings] = await Promise.all([getSiteSettings(), getGlobalSeoSettings()]);
  return buildProjectsIndexMetadata({ siteSettings, globalSeoSettings });
}

export default async function ProjectsIndexPage() {
  const [projects, siteSettings] = await Promise.all([getPublishedProjects(), getSiteSettings()]);

  return (
    <main className="relative overflow-hidden bg-[#05060a]">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,transparent_7.9%,rgba(255,255,255,0.08)_7.95%,rgba(255,255,255,0.08)_8.02%,transparent_8.07%),linear-gradient(90deg,transparent_91.9%,rgba(255,255,255,0.08)_91.95%,rgba(255,255,255,0.08)_92.02%,transparent_92.07%),radial-gradient(circle_at_top,rgba(56,152,239,0.14),transparent_28%),linear-gradient(180deg,#04050a_0%,#060814_38%,#05060a_100%)]" />

      <HomeHeader active="projects" />

      <section className="mx-auto max-w-7xl px-6 pb-20 pt-12 sm:px-8 lg:px-12 lg:pb-24 lg:pt-16">
        <div className="max-w-3xl space-y-5">
          <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-[#a3afd3] shadow-sm backdrop-blur">
            {siteSettings?.siteName ?? "Tuntubuntu"} Projects
          </span>
          <h1 className="bg-[linear-gradient(90deg,#3898ef_0%,#ffffff_76%)] bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-5xl lg:text-6xl">
            Selected work, shipped stories, and published case studies.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-[#a3afd3]">
            A public showcase powered by the same structured editor, publishing workflow, and metadata system as the blog.
          </p>
        </div>
      </section>

      <section className="relative z-10 rounded-t-[40px] bg-[#f8fafc] px-6 pb-20 pt-14 shadow-[0_-24px_80px_rgba(3,8,28,0.3)] sm:px-8 lg:px-12 lg:pb-24">
        <div className="mx-auto max-w-7xl">
          {projects.length === 0 ? (
            <section className="rounded-[36px] border border-dashed border-slate-300 bg-white/90 p-10 shadow-sm backdrop-blur">
              <div className="max-w-2xl space-y-4">
                <p className="text-sm font-medium uppercase tracking-[0.22em] text-slate-500">No published projects yet</p>
                <h2 className="text-3xl font-semibold tracking-tight text-slate-950">The portfolio is ready when the first project is.</h2>
                <p className="text-base leading-8 text-slate-600">
                  Publish a project from the admin workspace and it will appear here automatically with its custom fields, media, and long-form content.
                </p>
                <Link
                  href="/admin/projects/new"
                  className="inline-flex items-center rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
                >
                  Create project
                </Link>
              </div>
            </section>
          ) : (
            <section className="grid gap-8 lg:grid-cols-2">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </section>
          )}
        </div>
      </section>
    </main>
  );
}
