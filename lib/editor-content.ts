import type { Prisma } from "@prisma/client";
import type { JSONContent } from "@tiptap/core";

export const emptyTiptapDocument: JSONContent = {
  type: "doc",
  content: [
    {
      type: "paragraph",
    },
  ],
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function normalizeTiptapContent(value: unknown): JSONContent {
  if (typeof value === "string") {
    try {
      return normalizeTiptapContent(JSON.parse(value));
    } catch {
      return {
        ...emptyTiptapDocument,
        content: [
          {
            type: "paragraph",
            content: [{ type: "text", text: value }],
          },
        ],
      };
    }
  }

  if (isRecord(value) && value.type === "doc") {
    return value as JSONContent;
  }

  return emptyTiptapDocument;
}

export function serializeTiptapContent(value: unknown) {
  return JSON.stringify(normalizeTiptapContent(value));
}

export function parseTiptapContentForPrisma(value: string): Prisma.InputJsonValue {
  return normalizeTiptapContent(value) as Prisma.InputJsonValue;
}
