"use client";

export type EditorImageAttributes = {
  src: string;
  alt?: string;
};

export function requestImageAttributes(initialSrc = "", initialAlt = ""): EditorImageAttributes | null {
  const src = window.prompt("Image URL", initialSrc)?.trim();

  if (!src) {
    return null;
  }

  const alt = window.prompt("Alt text (optional)", initialAlt)?.trim() ?? "";

  return {
    src,
    alt: alt || undefined,
  };
}
