"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import { type PostStatus } from "@prisma/client";
import { useRouter } from "next/navigation";
import { useFormStatus } from "react-dom";

import { savePostAction, type PostActionState } from "@/app/admin/posts/actions";
import { AdminPageHeader } from "@/components/admin/layout/admin-page-header";
import { DeletePostButton } from "@/components/admin/posts/delete-post-button";
import { PostSettingsSidebar } from "@/components/admin/posts/post-settings-sidebar";
import { EditorShell } from "@/components/editor/editor-shell";

type PostEditorFormProps = {
  mode: "new" | "edit";
  title: string;
  description: string;
  values: {
    id?: string;
    title: string;
    contentJson: string;
    slug: string;
    status: PostStatus;
    publishedAt: Date | null;
    featuredImage: string | null;
    excerpt: string | null;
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

const initialState: PostActionState = {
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

export function PostEditorForm({ mode, title, description, values }: PostEditorFormProps) {
  const router = useRouter();
  const [state, formAction] = useActionState(savePostAction, initialState);
  const [titleValue, setTitleValue] = useState(values.title);
  const [slugValue, setSlugValue] = useState(values.slug);
  const [contentValue, setContentValue] = useState(values.contentJson);
  const [statusValue, setStatusValue] = useState<PostStatus>(values.status);
  const [publishedAtValue, setPublishedAtValue] = useState(
    values.publishedAt
      ? `${values.publishedAt.getFullYear()}-${`${values.publishedAt.getMonth() + 1}`.padStart(2, "0")}-${`${values.publishedAt.getDate()}`.padStart(2, "0")}T${`${values.publishedAt.getHours()}`.padStart(2, "0")}:${`${values.publishedAt.getMinutes()}`.padStart(2, "0")}`
      : "",
  );
  const [excerptValue, setExcerptValue] = useState(values.excerpt ?? "");
  const [featuredImageValue, setFeaturedImageValue] = useState(values.featuredImage ?? "");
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
    if (state.success && state.postId && mode === "new") {
      router.replace(`/admin/posts/${state.postId}/edit`);
      router.refresh();
      return;
    }

    if (state.success) {
      router.refresh();
    }
  }, [mode, router, state.postId, state.success]);

  const sidebarValues = useMemo(
    () => ({
      slug: state.slug ?? slugValue,
      status: state.status ?? statusValue,
      publishedAt: publishedAtValue ? new Date(publishedAtValue) : state.status === "PUBLISHED" ? new Date() : values.publishedAt,
      featuredImage: featuredImageValue || null,
      excerpt: excerptValue || null,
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
      excerptValue,
      featuredImageValue,
      ogDescriptionValue,
      ogImageValue,
      ogTitleValue,
      publishedAtValue,
      robotsFollowValue,
      robotsIndexValue,
      seoDescriptionValue,
      seoTitleValue,
      slugValue,
      state.slug,
      state.status,
      values.publishedAt,
      statusValue,
      twitterDescriptionValue,
      twitterImageValue,
      twitterTitleValue,
    ],
  );

  return (
    <div>
      <AdminPageHeader
        eyebrow={mode === "new" ? "Posts" : "Editing"}
        title={title}
        description={description}
        actions={[
          { label: "Preview", variant: "ghost" },
        ]}
      />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        {mode === "edit" && values.id ? (
          <DeletePostButton
            postId={values.id}
            postTitle={titleValue || values.title}
            redirectTo="/admin/posts"
            variant="danger"
          />
        ) : null}
      </div>

      <form action={formAction}>
        <input type="hidden" name="id" value={values.id ?? ""} />

        <div className="mb-4 flex flex-wrap items-center gap-3">
          <SubmitButton intent="draft" label="Save Draft" variant="secondary" />
          <SubmitButton intent="publish" label="Publish" variant="default" />
          {state.message ? (
            <p className={`text-sm ${state.success ? "text-emerald-700" : "text-rose-600"}`}>{state.message}</p>
          ) : null}
          {state.errors?.form ? <p className="text-sm text-rose-600">{state.errors.form}</p> : null}
        </div>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
          <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
            <div className="space-y-6">
              <div>
                <label htmlFor="post-title" className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                  Title
                </label>
                <input
                  id="post-title"
                  name="title"
                  value={titleValue}
                  onChange={(event) => setTitleValue(event.target.value)}
                  placeholder="Untitled post"
                  className="w-full rounded-[24px] border border-slate-200 bg-slate-50 px-5 py-4 text-2xl font-semibold tracking-tight text-slate-950 outline-none"
                />
                {state.errors?.title ? <p className="mt-2 text-sm text-rose-600">{state.errors.title}</p> : null}
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                  Content
                </label>
                <EditorShell
                  name="contentJson"
                  value={contentValue}
                  onChange={setContentValue}
                  placeholder="Write something thoughtful..."
                />
                <div className="mt-4 rounded-[24px] border border-dashed border-slate-300 bg-slate-50 px-5 py-6 text-sm leading-7 text-slate-500">
                  The editor stores structured JSON directly in `Post.contentJson`, so future slash commands,
                  richer blocks, and SEO-aware workflows can build on the same content model.
                </div>
              </div>
            </div>
          </section>

          <PostSettingsSidebar
            {...sidebarValues}
            editable
            showPublishing
            onSlugChange={setSlugValue}
            onStatusChange={setStatusValue}
            onPublishedAtChange={setPublishedAtValue}
            onFeaturedImageChange={setFeaturedImageValue}
            onExcerptChange={setExcerptValue}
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
