import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

import { NextResponse } from "next/server";

const ALLOWED_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
const UPLOAD_DIRECTORIES = new Set(["posts", "editor"]);

function sanitizeFileNameSegment(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

function getExtensionFromFile(file: File) {
  const originalExtension = path.extname(file.name).toLowerCase();

  if (originalExtension) {
    return originalExtension;
  }

  switch (file.type) {
    case "image/jpeg":
      return ".jpg";
    case "image/png":
      return ".png";
    case "image/webp":
      return ".webp";
    case "image/gif":
      return ".gif";
    default:
      return "";
  }
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const directoryValue = formData.get("directory");
    const directory = typeof directoryValue === "string" && UPLOAD_DIRECTORIES.has(directoryValue) ? directoryValue : "posts";

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No image file was provided." }, { status: 400 });
    }

    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      return NextResponse.json({ error: "Unsupported file type. Please upload a JPG, PNG, WebP, or GIF image." }, { status: 415 });
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json({ error: "Image is too large. The maximum upload size is 5 MB." }, { status: 413 });
    }

    const safeBaseName = sanitizeFileNameSegment(path.basename(file.name, path.extname(file.name))) || "image";
    const extension = getExtensionFromFile(file);
    const fileName = `${safeBaseName}-${randomUUID()}${extension}`;
    const relativeDirectory = path.join("uploads", directory);
    const absoluteDirectory = path.join(process.cwd(), "public", relativeDirectory);
    const absoluteFilePath = path.join(absoluteDirectory, fileName);
    const fileBuffer = Buffer.from(await file.arrayBuffer());

    await mkdir(absoluteDirectory, { recursive: true });
    await writeFile(absoluteFilePath, fileBuffer);

    return NextResponse.json({
      url: `/${relativeDirectory.replace(/\\/g, "/")}/${fileName}`,
      filename: fileName,
      mimeType: file.type,
      size: file.size,
    });
  } catch (error) {
    console.error("Image upload failed", error);

    return NextResponse.json(
      { error: "Image upload failed. Please try again." },
      { status: 500 },
    );
  }
}
