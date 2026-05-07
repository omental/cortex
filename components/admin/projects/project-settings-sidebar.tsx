"use client";

import { useState } from "react";
import type { ProjectStatus } from "@prisma/client";
import { ExternalLink, Trash2, Upload } from "lucide-react";

import { formatAdminDateTime } from "@/lib/format";
import { pickImageFile, uploadImageFile } from "@/lib/image-upload";

type ProjectSettingsSidebarProps = {
  slug: string;
  status: ProjectStatus;
  publishedAt: Date | null;
  featuredImage: string | null;
  summary: string | null;
  clientName?: string | null;
  industry?: string | null;
  stack?: string | null;
  year?: string | null;
  externalUrl?: string | null;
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
  onSlugChange?: (value: string) => void;
  onStatusChange?: (value: ProjectStatus) => void;
  onPublishedAtChange?: (value: string) => void;
  onFeaturedImageChange?: (value: string) => void;
  onSummaryChange?: (value: string) => void;
  onClientNameChange?: (value: string) => void;
  onIndustryChange?: (value: string) => void;
  onStackChange?: (value: string) => void;
  onYearChange?: (value: string) => void;
  onExternalUrlChange?: (value: string) => void;
  onFeaturedChange?: (value: boolean) => void;
  onSeoTitleChange?: (value: string) => void;
  onSeoDescriptionChange?: (value: string) => void;
  onCanonicalUrlChange?: (value: string) => void;
  onOgTitleChange?: (value: string) => void;
  onOgDescriptionChange?: (value: string) => void;
  onOgImageChange?: (value: string) => void;
  onTwitterTitleChange?: (value: string) => void;
  onTwitterDescriptionChange?: (value: string) => void;
  onTwitterImageChange?: (value: string) => void;
  onRobotsIndexChange?: (value: boolean) => void;
  onRobotsFollowChange?: (value: boolean) => void;
  slugError?: string;
};

function SidebarCard({
  title,
  description,
  children,
}: Readonly<{
  title: string;
  description?: string;
  children: React.ReactNode;
}>) {
  return (
    <section className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">{title}</h2>
      {description ? <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p> : null}
      <div className="mt-4">{children}</div>
    </section>
  );
}

function EditableInput({
  id,
  name,
  value,
  placeholder,
  onChange,
}: {
  id: string;
  name: string;
  value: string;
  placeholder?: string;
  onChange?: (value: string) => void;
}) {
  return (
    <input
      id={id}
      name={name}
      value={value}
      placeholder={placeholder}
      onChange={(event) => onChange?.(event.target.value)}
      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
    />
  );
}

function EditableTextarea({
  id,
  name,
  value,
  placeholder,
  onChange,
  rows = 4,
}: {
  id: string;
  name: string;
  value: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  rows?: number;
}) {
  return (
    <textarea
      id={id}
      name={name}
      rows={rows}
      value={value}
      placeholder={placeholder}
      onChange={(event) => onChange?.(event.target.value)}
      className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
    />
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
  onChange?: (checked: boolean) => void;
}) {
  return (
    <label htmlFor={id} className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <input
        id={id}
        name={name}
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange?.(event.target.checked)}
        className="h-4 w-4 rounded border-slate-300 text-slate-950"
      />
    </label>
  );
}

function formatDateTimeLocalValue(date: Date | null) {
  if (!date) {
    return "";
  }

  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  const hours = `${date.getHours()}`.padStart(2, "0");
  const minutes = `${date.getMinutes()}`.padStart(2, "0");

  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

export function ProjectSettingsSidebar({
  slug,
  status,
  publishedAt,
  featuredImage,
  summary,
  clientName,
  industry,
  stack,
  year,
  externalUrl,
  featured,
  seoTitle,
  seoDescription,
  canonicalUrl,
  ogTitle,
  ogDescription,
  ogImage,
  twitterTitle,
  twitterDescription,
  twitterImage,
  robotsIndex,
  robotsFollow,
  onSlugChange,
  onStatusChange,
  onPublishedAtChange,
  onFeaturedImageChange,
  onSummaryChange,
  onClientNameChange,
  onIndustryChange,
  onStackChange,
  onYearChange,
  onExternalUrlChange,
  onFeaturedChange,
  onSeoTitleChange,
  onSeoDescriptionChange,
  onCanonicalUrlChange,
  onOgTitleChange,
  onOgDescriptionChange,
  onOgImageChange,
  onTwitterTitleChange,
  onTwitterDescriptionChange,
  onTwitterImageChange,
  onRobotsIndexChange,
  onRobotsFollowChange,
  slugError,
}: ProjectSettingsSidebarProps) {
  const [featuredImageError, setFeaturedImageError] = useState("");
  const [featuredImageUploading, setFeaturedImageUploading] = useState(false);

  const handleFeaturedImageUpload = async () => {
    setFeaturedImageError("");
    const file = await pickImageFile();

    if (!file) {
      return;
    }

    try {
      setFeaturedImageUploading(true);
      const uploadedImage = await uploadImageFile(file, "posts");
      onFeaturedImageChange?.(uploadedImage.url);
    } catch (error) {
      setFeaturedImageError(error instanceof Error ? error.message : "Featured image upload failed.");
    } finally {
      setFeaturedImageUploading(false);
    }
  };

  return (
    <div className="space-y-4">
      <SidebarCard title="Publishing" description="Manage visibility, slug, timing, and featured placement.">
        <div className="space-y-4">
          <div>
            <label htmlFor="project-slug" className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
              Slug
            </label>
            <EditableInput
              id="project-slug"
              name="slug"
              value={slug}
              placeholder="Generated from title if left empty"
              onChange={onSlugChange}
            />
            {slugError ? <p className="mt-2 text-sm text-rose-600">{slugError}</p> : null}
          </div>
          <div>
            <label htmlFor="project-status" className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
              Status
            </label>
            <select
              id="project-status"
              name="status"
              value={status}
              onChange={(event) => onStatusChange?.(event.target.value as ProjectStatus)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
            >
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </div>
          <div>
            <label htmlFor="project-published-at" className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
              Published date
            </label>
            <input
              id="project-published-at"
              name="publishedAt"
              type="datetime-local"
              value={formatDateTimeLocalValue(publishedAt)}
              onChange={(event) => onPublishedAtChange?.(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
            />
            {publishedAt ? <p className="mt-2 text-xs text-slate-500">{formatAdminDateTime(publishedAt)}</p> : null}
          </div>
          <ToggleField
            id="project-featured-toggle"
            name="featured"
            label="Feature on the projects index"
            checked={featured}
            onChange={onFeaturedChange}
          />
        </div>
      </SidebarCard>

      <SidebarCard title="Featured image" description="Upload a local image or paste a direct URL for the project cover.">
        <div className="space-y-4">
          <div className="flex gap-3">
            <div className="min-w-0 flex-1">
              <EditableInput
                id="project-featured-image"
                name="featuredImage"
                value={featuredImage ?? ""}
                placeholder="https://example.com/project-cover.jpg"
                onChange={onFeaturedImageChange}
              />
            </div>
            <button
              type="button"
              onClick={() => void handleFeaturedImageUpload()}
              disabled={featuredImageUploading}
              className="inline-flex shrink-0 items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Upload className="h-4 w-4" />
              {featuredImageUploading ? "Uploading..." : "Upload"}
            </button>
          </div>
          {featuredImageError ? <p className="text-sm text-rose-600">{featuredImageError}</p> : null}
          <div className="overflow-hidden rounded-[24px] border border-dashed border-slate-300 bg-slate-50">
            {featuredImage ? (
              <div>
                <div className="aspect-[16/9] bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={featuredImage} alt="Project preview" className="h-full w-full object-cover" />
                </div>
                <div className="flex items-center justify-between gap-3 px-4 py-3">
                  <a
                    href={featuredImage}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-950"
                  >
                    Open image
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onFeaturedImageChange?.("")}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
                  >
                    <Trash2 className="h-4 w-4" />
                    Clear
                  </button>
                </div>
              </div>
            ) : (
              <div className="px-4 py-10 text-center text-sm text-slate-500">Project image preview</div>
            )}
          </div>
        </div>
      </SidebarCard>

      <SidebarCard title="Project details" description="Structured fields for summaries, clients, and case-study metadata.">
        <div className="space-y-4">
          <EditableTextarea id="project-summary" name="summary" value={summary ?? ""} placeholder="Short summary for cards and hero intros." onChange={onSummaryChange} />
          <EditableInput id="project-client-name" name="clientName" value={clientName ?? ""} placeholder="Client name" onChange={onClientNameChange} />
          <EditableInput id="project-industry" name="industry" value={industry ?? ""} placeholder="Industry" onChange={onIndustryChange} />
          <EditableInput id="project-stack" name="stack" value={stack ?? ""} placeholder="Stack" onChange={onStackChange} />
          <EditableInput id="project-year" name="year" value={year ?? ""} placeholder="2026" onChange={onYearChange} />
          <EditableInput id="project-external-url" name="externalUrl" value={externalUrl ?? ""} placeholder="https://example.com/case-study" onChange={onExternalUrlChange} />
        </div>
      </SidebarCard>

      <SidebarCard title="SEO" description="Metadata fields for search, sharing, and indexing controls.">
        <div className="space-y-4">
          <EditableInput id="project-seo-title" name="seoTitle" value={seoTitle ?? ""} placeholder="SEO title" onChange={onSeoTitleChange} />
          <EditableTextarea id="project-seo-description" name="seoDescription" value={seoDescription ?? ""} placeholder="SEO description" onChange={onSeoDescriptionChange} rows={4} />
          <EditableInput id="project-canonical-url" name="canonicalUrl" value={canonicalUrl ?? ""} placeholder="https://example.com/projects/project-slug" onChange={onCanonicalUrlChange} />
          <div className="grid gap-3">
            <ToggleField id="project-robots-index" name="robotsIndex" label="Allow indexing" checked={robotsIndex} onChange={onRobotsIndexChange} />
            <ToggleField id="project-robots-follow" name="robotsFollow" label="Allow following links" checked={robotsFollow} onChange={onRobotsFollowChange} />
          </div>
        </div>
      </SidebarCard>

      <SidebarCard title="Open Graph" description="Customize social previews for platforms that use OG tags.">
        <div className="space-y-4">
          <EditableInput id="project-og-title" name="ogTitle" value={ogTitle ?? ""} placeholder="Open Graph title" onChange={onOgTitleChange} />
          <EditableTextarea id="project-og-description" name="ogDescription" value={ogDescription ?? ""} placeholder="Open Graph description" onChange={onOgDescriptionChange} rows={4} />
          <EditableInput id="project-og-image" name="ogImage" value={ogImage ?? ""} placeholder="Open Graph image URL" onChange={onOgImageChange} />
        </div>
      </SidebarCard>

      <SidebarCard title="Twitter" description="Customize how the project appears on social previews.">
        <div className="space-y-4">
          <EditableInput id="project-twitter-title" name="twitterTitle" value={twitterTitle ?? ""} placeholder="Twitter title" onChange={onTwitterTitleChange} />
          <EditableTextarea id="project-twitter-description" name="twitterDescription" value={twitterDescription ?? ""} placeholder="Twitter description" onChange={onTwitterDescriptionChange} rows={4} />
          <EditableInput id="project-twitter-image" name="twitterImage" value={twitterImage ?? ""} placeholder="Twitter image URL" onChange={onTwitterImageChange} />
        </div>
      </SidebarCard>
    </div>
  );
}
