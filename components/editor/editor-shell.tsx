"use client";

import { useEditor } from "@tiptap/react";
import { useEffect } from "react";

import { EditorBubbleMenu } from "@/components/editor/editor-bubble-menu";
import { EditorToolbar } from "@/components/editor/editor-toolbar";
import { createEditorExtensions } from "@/components/editor/extensions/starter-kit";
import { TiptapEditor } from "@/components/editor/tiptap-editor";
import { normalizeTiptapContent, serializeTiptapContent } from "@/lib/editor-content";

type EditorShellProps = {
  name: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export function EditorShell({ name, value, onChange, placeholder = "Start writing..." }: EditorShellProps) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: createEditorExtensions(placeholder),
    content: normalizeTiptapContent(value),
    editorProps: {
      attributes: {
        class:
          "tuntubuntu-editor prose prose-slate max-w-none min-h-[420px] px-1 py-1 focus:outline-none",
      },
    },
    onUpdate({ editor: currentEditor }) {
      onChange(serializeTiptapContent(currentEditor.getJSON()));
    },
  });

  useEffect(() => {
    if (!editor) {
      return;
    }

    const nextSerialized = serializeTiptapContent(value);
    const currentSerialized = serializeTiptapContent(editor.getJSON());

    if (nextSerialized !== currentSerialized) {
      editor.commands.setContent(normalizeTiptapContent(value), {
        emitUpdate: false,
      });
    }
  }, [editor, value]);

  return (
    <div className="space-y-4">
      <input type="hidden" name={name} value={serializeTiptapContent(value)} />
      <EditorToolbar editor={editor} />
      <div className="rounded-[28px] border border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] px-6 py-6 shadow-sm transition focus-within:border-slate-300 focus-within:shadow-[0_20px_50px_-28px_rgba(15,23,42,0.35)] sm:px-8 sm:py-7">
        <EditorBubbleMenu editor={editor} />
        <TiptapEditor editor={editor} />
      </div>
    </div>
  );
}
