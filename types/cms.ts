export type PostStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export type EditorDocument = Record<string, unknown>;

export type SeoSnapshot = {
  title: string | null;
  description: string | null;
  canonicalUrl: string | null;
  noIndex: boolean;
};
