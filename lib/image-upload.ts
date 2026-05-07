export type UploadedImageResult = {
  url: string;
  filename: string;
  mimeType: string;
  size: number;
};

type UploadDirectory = "posts" | "editor";

const ACCEPTED_IMAGE_TYPES = "image/jpeg,image/png,image/webp,image/gif";

export function pickImageFile() {
  return new Promise<File | null>((resolve) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ACCEPTED_IMAGE_TYPES;

    input.addEventListener(
      "change",
      () => {
        resolve(input.files?.[0] ?? null);
      },
      { once: true },
    );

    input.click();
  });
}

export async function uploadImageFile(file: File, directory: UploadDirectory): Promise<UploadedImageResult> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("directory", directory);

  const response = await fetch("/api/upload/image", {
    method: "POST",
    body: formData,
  });

  const payload = (await response.json()) as UploadedImageResult & { error?: string };

  if (!response.ok) {
    throw new Error(payload.error || "Image upload failed.");
  }

  return payload;
}
