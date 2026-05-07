"use client";

import { forwardRef, useEffect, useImperativeHandle, useState } from "react";
import type { Editor } from "@tiptap/react";

import { cn } from "@/lib/utils";

export type SlashCommandItem = {
  title: string;
  description: string;
  searchTerms: string[];
  icon: React.ComponentType<{ className?: string }>;
  command: ({ editor, range }: { editor: Editor; range: { from: number; to: number } }) => void;
};

export type SlashCommandMenuProps = {
  items: SlashCommandItem[];
  command: (item: SlashCommandItem) => void;
};

export type SlashCommandMenuHandle = {
  onKeyDown: (event: KeyboardEvent) => boolean;
};

export const SlashCommandMenu = forwardRef<SlashCommandMenuHandle, SlashCommandMenuProps>(
  function SlashCommandMenu({ items, command }, ref) {
    const [selectedIndex, setSelectedIndex] = useState(0);

    useEffect(() => {
      setSelectedIndex(0);
    }, [items]);

    const selectItem = (index: number) => {
      const item = items[index];

      if (item) {
        command(item);
      }
    };

    useImperativeHandle(ref, () => ({
      onKeyDown: (event) => {
        if (items.length === 0) {
          return false;
        }

        if (event.key === "ArrowUp") {
          setSelectedIndex((current) => (current + items.length - 1) % items.length);
          return true;
        }

        if (event.key === "ArrowDown") {
          setSelectedIndex((current) => (current + 1) % items.length);
          return true;
        }

        if (event.key === "Enter") {
          selectItem(selectedIndex);
          return true;
        }

        return false;
      },
    }));

    if (items.length === 0) {
      return (
        <div className="w-80 rounded-[20px] border border-slate-200 bg-white p-3 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.35)]">
          <p className="px-2 py-1 text-sm text-slate-500">No commands found.</p>
        </div>
      );
    }

    return (
      <div className="w-80 rounded-[20px] border border-slate-200 bg-white p-2 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.35)]">
        <div className="mb-1 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
          Insert block
        </div>
        <div className="space-y-1">
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <button
                key={item.title}
                type="button"
                onClick={() => selectItem(index)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-2xl px-3 py-3 text-left transition",
                  index === selectedIndex ? "bg-slate-950 text-white" : "text-slate-700 hover:bg-slate-100",
                )}
              >
                <div
                  className={cn(
                    "rounded-xl p-2",
                    index === selectedIndex ? "bg-white/10 text-white" : "bg-slate-100 text-slate-700",
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className={cn("mt-1 text-xs leading-5", index === selectedIndex ? "text-slate-300" : "text-slate-500")}>
                    {item.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  },
);
