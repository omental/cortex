"use client";

import type { Editor } from "@tiptap/react";
import { EditorContent } from "@tiptap/react";

type TiptapEditorProps = {
  editor: Editor | null;
};

export function TiptapEditor({ editor }: TiptapEditorProps) {
  return <EditorContent editor={editor} />;
}
