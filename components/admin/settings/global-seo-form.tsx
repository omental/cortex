"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useFormStatus } from "react-dom";

import { saveGlobalSeoSettingsAction, type GlobalSeoActionState } from "@/app/admin/seo/actions";

type GlobalSeoFormProps = {
  values: {
    metaTitleTemplate: string;
    defaultMetaDescription: string;
    defaultOgImage: string;
    defaultTwitterImage: string;
    robotsIndex: boolean;
    robotsFollow: boolean;
  };
};

const initialState: GlobalSeoActionState = {
  success: false,
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center rounded-full bg-slate-950 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Saving..." : "Save SEO settings"}
    </button>
  );
}

function Field({
  label,
  htmlFor,
  description,
  children,
}: Readonly<{
  label: string;
  htmlFor: string;
  description?: string;
  children: React.ReactNode;
}>) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
        {label}
      </label>
      {children}
      {description ? <p className="mt-2 text-sm text-slate-500">{description}</p> : null}
    </div>
  );
}

function ToggleField({
  id,
  name,
  label,
  checked,
  onChange,
}: {
  id: string;
  name: string;
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <label htmlFor={id} className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <input
        id={id}
        name={name}
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="h-4 w-4 rounded border-slate-300 text-slate-950"
      />
    </label>
  );
}

export function GlobalSeoForm({ values }: GlobalSeoFormProps) {
  const router = useRouter();
  const [state, formAction] = useActionState(saveGlobalSeoSettingsAction, initialState);
  const [metaTitleTemplate, setMetaTitleTemplate] = useState(values.metaTitleTemplate);
  const [defaultMetaDescription, setDefaultMetaDescription] = useState(values.defaultMetaDescription);
  const [defaultOgImage, setDefaultOgImage] = useState(values.defaultOgImage);
  const [defaultTwitterImage, setDefaultTwitterImage] = useState(values.defaultTwitterImage);
  const [robotsIndex, setRobotsIndex] = useState(values.robotsIndex);
  const [robotsFollow, setRobotsFollow] = useState(values.robotsFollow);

  useEffect(() => {
    if (state.success) {
      router.refresh();
    }
  }, [router, state.success]);

  return (
    <form action={formAction} className="space-y-6 rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
      <div className="grid gap-6 lg:grid-cols-2">
        <Field label="Meta title template" htmlFor="seo-meta-title-template" description="Use %s or {title} as the page title placeholder.">
          <input
            id="seo-meta-title-template"
            name="metaTitleTemplate"
            value={metaTitleTemplate}
            onChange={(event) => setMetaTitleTemplate(event.target.value)}
            placeholder="%s | Tuntubuntu"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
          />
        </Field>

        <Field label="Default OG image" htmlFor="seo-default-og-image" description="Used when a post has no custom OG image or featured image.">
          <input
            id="seo-default-og-image"
            name="defaultOgImage"
            value={defaultOgImage}
            onChange={(event) => setDefaultOgImage(event.target.value)}
            placeholder="/uploads/posts/default-og.jpg"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
          />
        </Field>
      </div>

      <Field
        label="Default meta description"
        htmlFor="seo-default-meta-description"
        description="Fallback description for blog pages and posts with no post-level summary."
      >
        <textarea
          id="seo-default-meta-description"
          name="defaultMetaDescription"
          rows={4}
          value={defaultMetaDescription}
          onChange={(event) => setDefaultMetaDescription(event.target.value)}
          className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
        />
      </Field>

      <Field label="Default Twitter image" htmlFor="seo-default-twitter-image" description="Fallback Twitter card image when no post-level image is available.">
        <input
          id="seo-default-twitter-image"
          name="defaultTwitterImage"
          value={defaultTwitterImage}
          onChange={(event) => setDefaultTwitterImage(event.target.value)}
          placeholder="/uploads/posts/default-twitter.jpg"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
        />
      </Field>

      <div className="grid gap-3 lg:grid-cols-2">
        <ToggleField
          id="seo-robots-index"
          name="robotsIndex"
          label="Allow search indexing by default"
          checked={robotsIndex}
          onChange={setRobotsIndex}
        />
        <ToggleField
          id="seo-robots-follow"
          name="robotsFollow"
          label="Allow link following by default"
          checked={robotsFollow}
          onChange={setRobotsFollow}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <SubmitButton />
        {state.message ? (
          <p className={`text-sm ${state.success ? "text-emerald-700" : "text-rose-600"}`}>{state.message}</p>
        ) : null}
        {state.errors?.form ? <p className="text-sm text-rose-600">{state.errors.form}</p> : null}
      </div>
    </form>
  );
}
