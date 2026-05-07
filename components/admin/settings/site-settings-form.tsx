"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useFormStatus } from "react-dom";

import { saveSiteSettingsAction, type SiteSettingsActionState } from "@/app/admin/settings/actions";

type SiteSettingsFormProps = {
  values: {
    siteName: string;
    siteUrl: string;
    logo: string;
    favicon: string;
    defaultLanguage: string;
  };
};

const initialState: SiteSettingsActionState = {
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
      {pending ? "Saving..." : "Save settings"}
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

export function SiteSettingsForm({ values }: SiteSettingsFormProps) {
  const router = useRouter();
  const [state, formAction] = useActionState(saveSiteSettingsAction, initialState);
  const [siteName, setSiteName] = useState(values.siteName);
  const [siteUrl, setSiteUrl] = useState(values.siteUrl);
  const [logo, setLogo] = useState(values.logo);
  const [favicon, setFavicon] = useState(values.favicon);
  const [defaultLanguage, setDefaultLanguage] = useState(values.defaultLanguage);

  useEffect(() => {
    if (state.success) {
      router.refresh();
    }
  }, [router, state.success]);

  return (
    <form action={formAction} className="space-y-6 rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
      <div className="grid gap-6 lg:grid-cols-2">
        <Field label="Site name" htmlFor="settings-site-name">
          <input
            id="settings-site-name"
            name="siteName"
            value={siteName}
            onChange={(event) => setSiteName(event.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
          />
          {state.errors?.siteName ? <p className="mt-2 text-sm text-rose-600">{state.errors.siteName}</p> : null}
        </Field>

        <Field label="Site URL" htmlFor="settings-site-url" description="Used for canonical URLs and public metadata.">
          <input
            id="settings-site-url"
            name="siteUrl"
            value={siteUrl}
            onChange={(event) => setSiteUrl(event.target.value)}
            placeholder="https://example.com"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
          />
          {state.errors?.siteUrl ? <p className="mt-2 text-sm text-rose-600">{state.errors.siteUrl}</p> : null}
        </Field>

        <Field label="Logo URL" htmlFor="settings-logo-url" description="Optional brand mark for future public surfaces.">
          <input
            id="settings-logo-url"
            name="logo"
            value={logo}
            onChange={(event) => setLogo(event.target.value)}
            placeholder="/uploads/posts/logo.png"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
          />
        </Field>

        <Field label="Favicon URL" htmlFor="settings-favicon-url" description="Optional icon path for future head metadata wiring.">
          <input
            id="settings-favicon-url"
            name="favicon"
            value={favicon}
            onChange={(event) => setFavicon(event.target.value)}
            placeholder="/favicon.ico"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
          />
        </Field>
      </div>

      <Field label="Default language" htmlFor="settings-default-language" description="Optional locale hint like en or en-US.">
        <input
          id="settings-default-language"
          name="defaultLanguage"
          value={defaultLanguage}
          onChange={(event) => setDefaultLanguage(event.target.value)}
          placeholder="en"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
        />
      </Field>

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
