"use client";

import { useState } from "react";
import type { PostStatus } from "@prisma/client";
import { ExternalLink, Trash2, Upload } from "lucide-react";

import { formatAdminDateTime } from "@/lib/format";
import { pickImageFile, uploadImageFile } from "@/lib/image-upload";

type PostSettingsSidebarProps = {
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
  showPublishing?: boolean;
  editable?: boolean;
  onSlugChange?: (value: string) => void;
  onStatusChange?: (value: PostStatus) => void;
  onPublishedAtChange?: (value: string) => void;
  onFeaturedImageChange?: (value: string) => void;
  onExcerptChange?: (value: string) => void;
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

function ReadOnlyInput({ value, placeholder }: { value?: string | null; placeholder?: string }) {
  return (
    <input
      readOnly
      value={value ?? ""}
      placeholder={placeholder}
      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
    />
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

export function PostSettingsSidebar({
  slug,
  status,
  publishedAt,
  featuredImage,
  excerpt,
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
  showPublishing = true,
  editable = false,
  onSlugChange,
  onStatusChange,
  onPublishedAtChange,
  onFeaturedImageChange,
  onExcerptChange,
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
}: PostSettingsSidebarProps) {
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
      {showPublishing ? (
        <SidebarCard title="Publishing" description="A future home for publishing controls and workflow actions.">
          <div className="space-y-4">
            <div>
              <label htmlFor="post-slug" className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                Slug
              </label>
              {editable ? (
                <EditableInput
                  id="post-slug"
                  name="slug"
                  value={slug}
                  placeholder="Generated from title if left empty"
                  onChange={onSlugChange}
                />
              ) : (
                <ReadOnlyInput value={slug} placeholder="post-slug" />
              )}
              {slugError ? <p className="mt-2 text-sm text-rose-600">{slugError}</p> : null}
            </div>
            <div>
              <label htmlFor="post-status" className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                Status
              </label>
              {editable ? (
                <select
                  id="post-status"
                  name="status"
                  value={status}
                  onChange={(event) => onStatusChange?.(event.target.value as PostStatus)}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
                >
                  <option value="DRAFT">Draft</option>
                  <option value="PUBLISHED">Published</option>
                  <option value="ARCHIVED">Archived</option>
                </select>
              ) : (
                <ReadOnlyInput value={status} />
              )}
            </div>
            <div>
              <label htmlFor="post-published-at" className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                Published date
              </label>
              {editable ? (
                <input
                  id="post-published-at"
                  name="publishedAt"
                  type="datetime-local"
                  value={formatDateTimeLocalValue(publishedAt)}
                  onChange={(event) => onPublishedAtChange?.(event.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
                />
              ) : (
                <ReadOnlyInput value={publishedAt ? formatAdminDateTime(publishedAt) : ""} placeholder="Not scheduled" />
              )}
            </div>
          </div>
        </SidebarCard>
      ) : null}

      <SidebarCard title="Featured image" description="Upload a local image or paste a direct URL for the post cover.">
        {editable ? (
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="min-w-0 flex-1">
                <EditableInput
                  id="post-featured-image"
                  name="featuredImage"
                  value={featuredImage ?? ""}
                  placeholder="https://example.com/cover.jpg"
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
                    <img src={featuredImage} alt="Featured preview" className="h-full w-full object-cover" />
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
                <div className="px-4 py-10 text-center text-sm text-slate-500">Featured image preview</div>
              )}
            </div>
          </div>
        ) : (
          <div className="overflow-hidden rounded-[24px] border border-dashed border-slate-300 bg-slate-50">
            {featuredImage ? (
              <div>
                <div className="aspect-[16/9] bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={featuredImage} alt="Featured preview" className="h-full w-full object-cover" />
                </div>
                <div className="px-4 py-3 text-sm text-slate-500">{featuredImage}</div>
              </div>
            ) : (
              <div className="px-4 py-10 text-center text-sm text-slate-500">Featured image placeholder</div>
            )}
          </div>
        )}
      </SidebarCard>

      <SidebarCard title="Excerpt">
        {editable ? (
          <EditableTextarea
            id="post-excerpt"
            name="excerpt"
            value={excerpt ?? ""}
            placeholder="Short summary for cards, listings, and future metadata snippets."
            onChange={onExcerptChange}
          />
        ) : (
          <textarea
            id="post-excerpt"
            readOnly
            value={excerpt ?? ""}
            placeholder="Short summary for cards, listings, and future metadata snippets."
            className="min-h-28 w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
          />
        )}
      </SidebarCard>

      <SidebarCard title="SEO" description="Metadata fields for search, sharing, and indexing controls.">
        <div className="space-y-4">
          <div>
            <label htmlFor="post-seo-title" className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
              SEO title
            </label>
            {editable ? (
              <EditableInput
                id="post-seo-title"
                name="seoTitle"
                value={seoTitle ?? ""}
                placeholder="SEO title"
                onChange={onSeoTitleChange}
              />
            ) : (
              <ReadOnlyInput value={seoTitle} placeholder="SEO title placeholder" />
            )}
          </div>
          <div>
            <label htmlFor="post-seo-description" className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
              SEO description
            </label>
            {editable ? (
              <EditableTextarea
                id="post-seo-description"
                name="seoDescription"
                value={seoDescription ?? ""}
                placeholder="SEO description"
                onChange={onSeoDescriptionChange}
                rows={4}
              />
            ) : (
              <textarea
                readOnly
                value={seoDescription ?? ""}
                placeholder="SEO description placeholder"
                className="min-h-24 w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
              />
            )}
          </div>
          <div>
            <label htmlFor="post-canonical-url" className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
              Canonical URL
            </label>
            {editable ? (
              <EditableInput
                id="post-canonical-url"
                name="canonicalUrl"
                value={canonicalUrl ?? ""}
                placeholder="https://example.com/post"
                onChange={onCanonicalUrlChange}
              />
            ) : (
              <ReadOnlyInput value={canonicalUrl} placeholder="https://example.com/post" />
            )}
          </div>
          <div className="grid gap-3">
            <ToggleField
              id="post-robots-index"
              name="robotsIndex"
              label="Allow indexing"
              checked={robotsIndex}
              onChange={onRobotsIndexChange}
            />
            <ToggleField
              id="post-robots-follow"
              name="robotsFollow"
              label="Allow following links"
              checked={robotsFollow}
              onChange={onRobotsFollowChange}
            />
          </div>
        </div>
      </SidebarCard>

      <SidebarCard title="Open Graph" description="Customize social previews for platforms that use OG tags.">
        <div className="space-y-4">
          <div>
            <label htmlFor="post-og-title" className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
              OG title
            </label>
            <EditableInput
              id="post-og-title"
              name="ogTitle"
              value={ogTitle ?? ""}
              placeholder="Open Graph title"
              onChange={onOgTitleChange}
            />
          </div>
          <div>
            <label htmlFor="post-og-description" className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
              OG description
            </label>
            <EditableTextarea
              id="post-og-description"
              name="ogDescription"
              value={ogDescription ?? ""}
              placeholder="Open Graph description"
              onChange={onOgDescriptionChange}
              rows={4}
            />
          </div>
          <div>
            <label htmlFor="post-og-image" className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
              OG image
            </label>
            <EditableInput
              id="post-og-image"
              name="ogImage"
              value={ogImage ?? ""}
              placeholder="Open Graph image URL"
              onChange={onOgImageChange}
            />
          </div>
        </div>
      </SidebarCard>

      <SidebarCard title="Twitter" description="Customize how the post appears on X and Twitter-style previews.">
        <div className="space-y-4">
          <div>
            <label htmlFor="post-twitter-title" className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
              Twitter title
            </label>
            <EditableInput
              id="post-twitter-title"
              name="twitterTitle"
              value={twitterTitle ?? ""}
              placeholder="Twitter title"
              onChange={onTwitterTitleChange}
            />
          </div>
          <div>
            <label htmlFor="post-twitter-description" className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
              Twitter description
            </label>
            <EditableTextarea
              id="post-twitter-description"
              name="twitterDescription"
              value={twitterDescription ?? ""}
              placeholder="Twitter description"
              onChange={onTwitterDescriptionChange}
              rows={4}
            />
          </div>
          <div>
            <label htmlFor="post-twitter-image" className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
              Twitter image
            </label>
            <EditableInput
              id="post-twitter-image"
              name="twitterImage"
              value={twitterImage ?? ""}
              placeholder="Twitter image URL"
              onChange={onTwitterImageChange}
            />
          </div>
        </div>
      </SidebarCard>
    </div>
  );
}
