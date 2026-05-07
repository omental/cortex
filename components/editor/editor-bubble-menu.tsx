"use client";

import type { Editor } from "@tiptap/react";
import { BubbleMenu } from "@tiptap/react/menus";
import { Bold, Code2, Italic, Strikethrough } from "lucide-react";
import type { BubbleMenuProps } from "@tiptap/react/menus";

import { cn } from "@/lib/utils";

function BubbleButton({
  active,
  onClick,
  children,
}: {
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-lg transition",
        active ? "bg-white text-slate-950" : "text-slate-300 hover:bg-white/10 hover:text-white",
      )}
    >
      {children}
    </button>
  );
}

export function EditorBubbleMenu({ editor }: { editor: Editor | null }) {
  if (!editor) {
    return null;
  }

  const shouldShow: NonNullable<BubbleMenuProps["shouldShow"]> = ({
    editor: currentEditor,
    from,
    to,
  }) => from !== to && !currentEditor.isActive("codeBlock");

  return (
    <BubbleMenu
      editor={editor}
      options={{
        placement: "top",
      }}
      shouldShow={shouldShow}
    >
      <div className="flex items-center gap-1 rounded-[16px] border border-slate-800 bg-slate-950 px-2 py-2 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.65)]">
        <BubbleButton active={editor.isActive("bold")} onClick={() => editor.chain().focus().toggleBold().run()}>
          <Bold className="h-4 w-4" />
        </BubbleButton>
        <BubbleButton active={editor.isActive("italic")} onClick={() => editor.chain().focus().toggleItalic().run()}>
          <Italic className="h-4 w-4" />
        </BubbleButton>
        <BubbleButton active={editor.isActive("strike")} onClick={() => editor.chain().focus().toggleStrike().run()}>
          <Strikethrough className="h-4 w-4" />
        </BubbleButton>
        <BubbleButton active={editor.isActive("code")} onClick={() => editor.chain().focus().toggleCode().run()}>
          <Code2 className="h-4 w-4" />
        </BubbleButton>
      </div>
    </BubbleMenu>
  );
}
