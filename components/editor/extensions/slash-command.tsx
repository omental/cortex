import { Extension } from "@tiptap/core";
import type { Editor } from "@tiptap/react";
import { ReactRenderer } from "@tiptap/react";
import { PluginKey } from "@tiptap/pm/state";
import Suggestion, { exitSuggestion } from "@tiptap/suggestion";
import {
  ChevronDown,
  Code2,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListChecks,
  ListOrdered,
  Minus,
  Pilcrow,
  Quote,
  Image as ImageIcon,
} from "lucide-react";

import { requestImageAttributes } from "@/components/editor/image-prompt";
import { pickImageFile, uploadImageFile } from "@/lib/image-upload";
import {
  SlashCommandMenu,
  type SlashCommandItem,
  type SlashCommandMenuHandle,
} from "@/components/editor/slash-command-menu";

export const slashCommandPluginKey = "slash-command";
const slashCommandPluginKeyRef = new PluginKey(slashCommandPluginKey);

type CommandContext = {
  editor: Editor;
  range: { from: number; to: number };
};

function createCommandItems(editor: Editor, range: { from: number; to: number }): SlashCommandItem[] {
  return [
    {
      title: "Text",
      description: "Start writing with a regular paragraph.",
      searchTerms: ["paragraph", "text", "body"],
      icon: Pilcrow,
      command: ({ editor: currentEditor, range: currentRange }: CommandContext) => {
        currentEditor.chain().focus().deleteRange(currentRange).setParagraph().run();
      },
    },
    {
      title: "Heading 1",
      description: "Large section heading.",
      searchTerms: ["h1", "heading", "title"],
      icon: Heading1,
      command: ({ editor: currentEditor, range: currentRange }: CommandContext) => {
        currentEditor.chain().focus().deleteRange(currentRange).toggleHeading({ level: 1 }).run();
      },
    },
    {
      title: "Heading 2",
      description: "Medium section heading.",
      searchTerms: ["h2", "heading", "subtitle"],
      icon: Heading2,
      command: ({ editor: currentEditor, range: currentRange }: CommandContext) => {
        currentEditor.chain().focus().deleteRange(currentRange).toggleHeading({ level: 2 }).run();
      },
    },
    {
      title: "Heading 3",
      description: "Compact section heading.",
      searchTerms: ["h3", "heading"],
      icon: Heading3,
      command: ({ editor: currentEditor, range: currentRange }: CommandContext) => {
        currentEditor.chain().focus().deleteRange(currentRange).toggleHeading({ level: 3 }).run();
      },
    },
    {
      title: "Bullet List",
      description: "Create a simple bulleted list.",
      searchTerms: ["list", "bullet", "ul"],
      icon: List,
      command: ({ editor: currentEditor, range: currentRange }: CommandContext) => {
        currentEditor.chain().focus().deleteRange(currentRange).toggleBulletList().run();
      },
    },
    {
      title: "Numbered List",
      description: "Create an ordered list.",
      searchTerms: ["list", "ordered", "numbered", "ol"],
      icon: ListOrdered,
      command: ({ editor: currentEditor, range: currentRange }: CommandContext) => {
        currentEditor.chain().focus().deleteRange(currentRange).toggleOrderedList().run();
      },
    },
    {
      title: "To-do List",
      description: "Track tasks with interactive checkboxes.",
      searchTerms: ["task", "todo", "checklist"],
      icon: ListChecks,
      command: ({ editor: currentEditor, range: currentRange }: CommandContext) => {
        currentEditor.chain().focus().deleteRange(currentRange).toggleTaskList().run();
      },
    },
    {
      title: "Quote",
      description: "Insert a blockquote.",
      searchTerms: ["quote", "blockquote", "citation"],
      icon: Quote,
      command: ({ editor: currentEditor, range: currentRange }: CommandContext) => {
        currentEditor.chain().focus().deleteRange(currentRange).toggleBlockquote().run();
      },
    },
    {
      title: "Code Block",
      description: "Insert a formatted code block.",
      searchTerms: ["code", "snippet", "pre"],
      icon: Code2,
      command: ({ editor: currentEditor, range: currentRange }: CommandContext) => {
        currentEditor.chain().focus().deleteRange(currentRange).toggleCodeBlock().run();
      },
    },
    {
      title: "Image",
      description: "Upload and insert an image from your device.",
      searchTerms: ["image", "photo", "media", "picture", "upload"],
      icon: ImageIcon,
      command: ({ editor: currentEditor, range: currentRange }: CommandContext) => {
        currentEditor.chain().focus().deleteRange(currentRange).run();

        void (async () => {
          const file = await pickImageFile();

          if (!file) {
            return;
          }

          try {
            const uploadedImage = await uploadImageFile(file, "editor");
            currentEditor.chain().focus().setImage({ src: uploadedImage.url, alt: file.name }).run();
          } catch (error) {
            window.alert(error instanceof Error ? error.message : "Image upload failed.");
          }
        })();
      },
    },
    {
      title: "Image URL",
      description: "Insert an image with a direct URL.",
      searchTerms: ["image", "url", "photo", "media", "picture"],
      icon: ImageIcon,
      command: ({ editor: currentEditor, range: currentRange }: CommandContext) => {
        const attributes = requestImageAttributes();

        if (!attributes) {
          return;
        }

        currentEditor.chain().focus().deleteRange(currentRange).setImage(attributes).run();
      },
    },
    {
      title: "Divider",
      description: "Separate sections with a divider.",
      searchTerms: ["divider", "rule", "hr"],
      icon: Minus,
      command: ({ editor: currentEditor, range: currentRange }: CommandContext) => {
        currentEditor.chain().focus().deleteRange(currentRange).setHorizontalRule().run();
      },
    },
    {
      title: "Toggle",
      description: "Insert a collapsible block for nested content.",
      searchTerms: ["toggle", "details", "collapse"],
      icon: ChevronDown,
      command: ({ editor: currentEditor, range: currentRange }: CommandContext) => {
        currentEditor.chain().focus().deleteRange(currentRange).insertToggleBlock().run();
      },
    },
  ].map((item) => {
    return {
      ...item,
      command: ({ editor: currentEditor, range: currentRange }: CommandContext) =>
        item.command({ editor: currentEditor ?? editor, range: currentRange ?? range }),
    };
  });
}

export const SlashCommand = Extension.create({
  name: "slashCommand",

  addOptions() {
    return {
      suggestion: {
        char: "/",
        allowSpaces: true,
        startOfLine: false,
        pluginKey: slashCommandPluginKeyRef,
        items: ({ editor, query, range }: { editor: Editor; query: string; range: { from: number; to: number } }) => {
          return createCommandItems(editor, range)
            .filter((item) => {
              const term = query.toLowerCase();
              return (
                item.title.toLowerCase().includes(term) ||
                item.description.toLowerCase().includes(term) ||
                item.searchTerms.some((searchTerm) => searchTerm.includes(term))
              );
            })
            .slice(0, 10);
        },
        render: () => {
          let component: ReactRenderer<SlashCommandMenuHandle> | null = null;
          let popupElement: HTMLDivElement | null = null;

          const updatePopupPosition = (clientRect?: DOMRect | null) => {
            if (!popupElement || !clientRect) {
              return;
            }

            popupElement.style.left = `${clientRect.left}px`;
            popupElement.style.top = `${clientRect.bottom + 10}px`;
          };

          return {
            onStart: (props: {
              editor: Editor;
              range: { from: number; to: number };
              items: SlashCommandItem[];
              command: (item: SlashCommandItem) => void;
              clientRect?: () => DOMRect | null;
            }) => {
              component = new ReactRenderer(SlashCommandMenu, {
                props: {
                  items: props.items,
                  command: (item: SlashCommandItem) => item.command(props),
                },
                editor: props.editor,
              });

              popupElement = document.createElement("div");
              popupElement.className = "fixed z-50";
              updatePopupPosition(props.clientRect?.());

              if (component.element) {
                popupElement.appendChild(component.element);
              }

              document.body.appendChild(popupElement);
            },

            onUpdate(props: {
              editor: Editor;
              range: { from: number; to: number };
              items: SlashCommandItem[];
              command: (item: SlashCommandItem) => void;
              clientRect?: () => DOMRect | null;
            }) {
              component?.updateProps({
                items: props.items,
                command: (item: SlashCommandItem) => item.command(props),
              });

              updatePopupPosition(props.clientRect?.());
            },

            onKeyDown(props: { editor: Editor; view: Editor["view"]; event: KeyboardEvent }) {
              if (props.event.key === "Escape") {
                exitSuggestion(props.editor.view, slashCommandPluginKeyRef);
                return true;
              }

              return component?.ref?.onKeyDown(props.event) ?? false;
            },

            onExit() {
              popupElement?.remove();
              component?.destroy();
              popupElement = null;
              component = null;
            },
          };
        },
      },
    };
  },

  addProseMirrorPlugins() {
    return [
      Suggestion({
        editor: this.editor,
        ...this.options.suggestion,
      }),
    ];
  },
});
