"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import { type ProjectStatus } from "@prisma/client";
import { useRouter } from "next/navigation";
import { useFormStatus } from "react-dom";

import { saveProjectAction, type ProjectActionState } from "@/app/admin/projects/actions";
import { AdminPageHeader } from "@/components/admin/layout/admin-page-header";
import { DeleteProjectButton } from "@/components/admin/projects/delete-project-button";
import { ProjectSettingsSidebar } from "@/components/admin/projects/project-settings-sidebar";
import { EditorShell } from "@/components/editor/editor-shell";

type ProjectEditorFormProps = {
  mode: "new" | "edit";
  title: string;
  description: string;
  values: {
    id?: string;
    title: string;
    contentJson: string;
    slug: string;
    summary: string | null;
    featuredImage: string | null;
    status: ProjectStatus;
    publishedAt: Date | null;
    clientName: string | null;
    industry: string | null;
    stack: string | null;
    year: string | null;
    externalUrl: string | null;
    featured: boolean;
    seoTitle?: string | null;
    seoDescription?: string | null;
    canonicalUrl?: string | null;
    ogTitle?: string | null;
    ogDescription?: string | null;
    ogImage?: string | null;
    twitterTitle?: string | null;
    twitterDescription?: string | null;
    twitterImage?: string | null;
    robotsIndex: boolean;
    robotsFollow: boolean;
  };
};

const initialState: ProjectActionState = {
  success: false,
  message: "",
};

function SubmitButton({
  intent,
  label,
  variant,
}: {
  intent: "draft" | "publish";
  label: string;
  variant: "default" | "secondary";
}) {
  const { pending } = useFormStatus();
  const className =
    variant === "default"
      ? "bg-slate-950 text-white hover:bg-slate-800"
      : "border border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-950";

  return (
    <button
      type="submit"
      name="intent"
      value={intent}
      disabled={pending}
      className={`inline-flex items-center justify-center rounded-full px-4 py-2.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {pending ? "Saving..." : label}
    </button>
  );
}

function toDateTimeLocal(date: Date | null) {
  if (!date) {
    return "";
  }

  return `${date.getFullYear()}-${`${date.getMonth() + 1}`.padStart(2, "0")}-${`${date.getDate()}`.padStart(2, "0")}T${`${date.getHours()}`.padStart(2, "0")}:${`${date.getMinutes()}`.padStart(2, "0")}`;
}

export function ProjectEditorForm({ mode, title, description, values }: ProjectEditorFormProps) {
  const router = useRouter();
  const [state, formAction] = useActionState(saveProjectAction, initialState);
  const [titleValue, setTitleValue] = useState(values.title);
  const [slugValue, setSlugValue] = useState(values.slug);
  const [summaryValue, setSummaryValue] = useState(values.summary ?? "");
  const [contentValue, setContentValue] = useState(values.contentJson);
  const [featuredImageValue, setFeaturedImageValue] = useState(values.featuredImage ?? "");
  const [statusValue, setStatusValue] = useState<ProjectStatus>(values.status);
  const [publishedAtValue, setPublishedAtValue] = useState(toDateTimeLocal(values.publishedAt));
  const [clientNameValue, setClientNameValue] = useState(values.clientName ?? "");
  const [industryValue, setIndustryValue] = useState(values.industry ?? "");
  const [stackValue, setStackValue] = useState(values.stack ?? "");
  const [yearValue, setYearValue] = useState(values.year ?? "");
  const [externalUrlValue, setExternalUrlValue] = useState(values.externalUrl ?? "");
  const [featuredValue, setFeaturedValue] = useState(values.featured);
  const [seoTitleValue, setSeoTitleValue] = useState(values.seoTitle ?? "");
  const [seoDescriptionValue, setSeoDescriptionValue] = useState(values.seoDescription ?? "");
  const [canonicalUrlValue, setCanonicalUrlValue] = useState(values.canonicalUrl ?? "");
  const [ogTitleValue, setOgTitleValue] = useState(values.ogTitle ?? "");
  const [ogDescriptionValue, setOgDescriptionValue] = useState(values.ogDescription ?? "");
  const [ogImageValue, setOgImageValue] = useState(values.ogImage ?? "");
  const [twitterTitleValue, setTwitterTitleValue] = useState(values.twitterTitle ?? "");
  const [twitterDescriptionValue, setTwitterDescriptionValue] = useState(values.twitterDescription ?? "");
  const [twitterImageValue, setTwitterImageValue] = useState(values.twitterImage ?? "");
  const [robotsIndexValue, setRobotsIndexValue] = useState(values.robotsIndex);
  const [robotsFollowValue, setRobotsFollowValue] = useState(values.robotsFollow);

  useEffect(() => {
    if (state.success && state.projectId && mode === "new") {
      router.replace(`/admin/projects/${state.projectId}/edit`);
      router.refresh();
      return;
    }

    if (state.success) {
      router.refresh();
    }
  }, [mode, router, state.projectId, state.success]);

  const sidebarValues = useMemo(
    () => ({
      slug: state.slug ?? slugValue,
      status: state.status ?? statusValue,
      publishedAt: publishedAtValue ? new Date(publishedAtValue) : state.status === "PUBLISHED" ? new Date() : values.publishedAt,
      featuredImage: featuredImageValue || null,
      summary: summaryValue || null,
      clientName: clientNameValue || null,
      industry: industryValue || null,
      stack: stackValue || null,
      year: yearValue || null,
      externalUrl: externalUrlValue || null,
      featured: featuredValue,
      seoTitle: seoTitleValue || null,
      seoDescription: seoDescriptionValue || null,
      canonicalUrl: canonicalUrlValue || null,
      ogTitle: ogTitleValue || null,
      ogDescription: ogDescriptionValue || null,
      ogImage: ogImageValue || null,
      twitterTitle: twitterTitleValue || null,
      twitterDescription: twitterDescriptionValue || null,
      twitterImage: twitterImageValue || null,
      robotsIndex: robotsIndexValue,
      robotsFollow: robotsFollowValue,
    }),
    [
      canonicalUrlValue,
      clientNameValue,
      externalUrlValue,
      featuredImageValue,
      featuredValue,
      industryValue,
      ogDescriptionValue,
      ogImageValue,
      ogTitleValue,
      publishedAtValue,
      robotsFollowValue,
      robotsIndexValue,
      seoDescriptionValue,
      seoTitleValue,
      slugValue,
      stackValue,
      state.slug,
      state.status,
      statusValue,
      summaryValue,
      twitterDescriptionValue,
      twitterImageValue,
      twitterTitleValue,
      values.publishedAt,
      yearValue,
    ],
  );

  return (
    <div>
      <AdminPageHeader eyebrow={mode === "new" ? "Projects" : "Editing"} title={title} description={description} actions={[{ label: "Preview", variant: "ghost" }]} />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        {mode === "edit" && values.id ? (
          <DeleteProjectButton projectId={values.id} projectTitle={titleValue || values.title} redirectTo="/admin/projects" variant="danger" />
        ) : null}
      </div>

      <form action={formAction}>
        <input type="hidden" name="id" value={values.id ?? ""} />

        <div className="mb-4 flex flex-wrap items-center gap-3">
          <SubmitButton intent="draft" label="Save Draft" variant="secondary" />
          <SubmitButton intent="publish" label="Publish" variant="default" />
          {state.message ? <p className={`text-sm ${state.success ? "text-emerald-700" : "text-rose-600"}`}>{state.message}</p> : null}
          {state.errors?.form ? <p className="text-sm text-rose-600">{state.errors.form}</p> : null}
        </div>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
          <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
            <div className="space-y-6">
              <div>
                <label htmlFor="project-title" className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                  Title
                </label>
                <input
                  id="project-title"
                  name="title"
                  value={titleValue}
                  onChange={(event) => setTitleValue(event.target.value)}
                  placeholder="Untitled project"
                  className="w-full rounded-[24px] border border-slate-200 bg-slate-50 px-5 py-4 text-2xl font-semibold tracking-tight text-slate-950 outline-none"
                />
                {state.errors?.title ? <p className="mt-2 text-sm text-rose-600">{state.errors.title}</p> : null}
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                  Content
                </label>
                <EditorShell name="contentJson" value={contentValue} onChange={setContentValue} placeholder="Tell the story behind the project..." />
                <div className="mt-4 rounded-[24px] border border-dashed border-slate-300 bg-slate-50 px-5 py-6 text-sm leading-7 text-slate-500">
                  Projects reuse the same Tiptap JSON content model as posts, so editorial tooling stays consistent across content types.
                </div>
              </div>
            </div>
          </section>

          <ProjectSettingsSidebar
            {...sidebarValues}
            onSlugChange={setSlugValue}
            onStatusChange={setStatusValue}
            onPublishedAtChange={setPublishedAtValue}
            onFeaturedImageChange={setFeaturedImageValue}
            onSummaryChange={setSummaryValue}
            onClientNameChange={setClientNameValue}
            onIndustryChange={setIndustryValue}
            onStackChange={setStackValue}
            onYearChange={setYearValue}
            onExternalUrlChange={setExternalUrlValue}
            onFeaturedChange={setFeaturedValue}
            onSeoTitleChange={setSeoTitleValue}
            onSeoDescriptionChange={setSeoDescriptionValue}
            onCanonicalUrlChange={setCanonicalUrlValue}
            onOgTitleChange={setOgTitleValue}
            onOgDescriptionChange={setOgDescriptionValue}
            onOgImageChange={setOgImageValue}
            onTwitterTitleChange={setTwitterTitleValue}
            onTwitterDescriptionChange={setTwitterDescriptionValue}
            onTwitterImageChange={setTwitterImageValue}
            onRobotsIndexChange={setRobotsIndexValue}
            onRobotsFollowChange={setRobotsFollowValue}
            slugError={state.errors?.slug}
          />
        </div>
      </form>
    </div>
  );
}
