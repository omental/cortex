"use client";

import { ChevronRight } from "lucide-react";
import { NodeViewContent, NodeViewWrapper, type NodeViewProps } from "@tiptap/react";

import { cn } from "@/lib/utils";

export function ToggleBlockView({ node, updateAttributes }: NodeViewProps) {
  const summary = typeof node.attrs.summary === "string" ? node.attrs.summary : "Toggle";
  const open = typeof node.attrs.open === "boolean" ? node.attrs.open : true;

  return (
    <NodeViewWrapper className="toggle-block my-4 rounded-[20px] border border-slate-200 bg-slate-50/70 p-3 transition hover:border-slate-300">
      <div className="flex items-center gap-2">
        <button
          type="button"
          contentEditable={false}
          aria-label={open ? "Collapse toggle" : "Expand toggle"}
          onClick={() => updateAttributes({ open: !open })}
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-white hover:text-slate-900"
        >
          <ChevronRight className={cn("h-4 w-4 transition-transform", open && "rotate-90")} />
        </button>
        <input
          value={summary}
          onChange={(event) => updateAttributes({ summary: event.target.value })}
          placeholder="Toggle"
          className="w-full bg-transparent text-sm font-medium text-slate-900 outline-none placeholder:text-slate-400"
        />
      </div>
      <div className={cn("pl-10 pt-3", !open && "hidden")}>
        <NodeViewContent className="tuntubuntu-editor" />
      </div>
    </NodeViewWrapper>
  );
}
