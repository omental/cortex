import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import TaskItem from "@tiptap/extension-task-item";
import TaskList from "@tiptap/extension-task-list";
import StarterKit from "@tiptap/starter-kit";

import { SlashCommand } from "@/components/editor/extensions/slash-command";
import { ToggleBlock } from "@/components/editor/extensions/toggle-block";

export function createEditorExtensions(placeholder: string) {
  return [
    StarterKit.configure({
      heading: {
        levels: [1, 2, 3],
      },
    }),
    TaskList.configure({
      HTMLAttributes: {
        class: "tuntubuntu-task-list",
      },
    }),
    TaskItem.configure({
      nested: true,
      HTMLAttributes: {
        class: "tuntubuntu-task-item",
      },
    }),
    Image.configure({
      inline: false,
      HTMLAttributes: {
        class: "tuntubuntu-editor-image",
      },
    }),
    ToggleBlock,
    Placeholder.configure({
      placeholder,
      emptyEditorClass:
        "is-editor-empty before:pointer-events-none before:absolute before:left-0 before:top-0 before:text-slate-400 before:content-[attr(data-placeholder)]",
    }),
    SlashCommand,
  ];
}
