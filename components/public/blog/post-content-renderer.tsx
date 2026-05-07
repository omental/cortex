import { Fragment } from "react";
import type { JSONContent } from "@tiptap/core";

import { normalizeTiptapContent } from "@/lib/editor-content";

type PostContentRendererProps = {
  content: unknown;
};

function renderTextWithMarks(node: JSONContent, key: string) {
  let output: React.ReactNode = node.text ?? "";

  for (const mark of node.marks ?? []) {
    if (mark.type === "bold") {
      output = <strong key={`${key}-bold`}>{output}</strong>;
      continue;
    }

    if (mark.type === "italic") {
      output = <em key={`${key}-italic`}>{output}</em>;
      continue;
    }

    if (mark.type === "strike") {
      output = <s key={`${key}-strike`}>{output}</s>;
      continue;
    }

    if (mark.type === "code") {
      output = <code key={`${key}-code`}>{output}</code>;
    }
  }

  return <Fragment key={key}>{output}</Fragment>;
}

function renderChildren(content: JSONContent[] | undefined, keyPrefix: string) {
  return content?.map((child, index) => renderNode(child, `${keyPrefix}-${index}`)) ?? null;
}

function renderListItem(node: JSONContent, key: string) {
  const checked = node.attrs && typeof node.attrs.checked === "boolean" ? node.attrs.checked : false;
  const children = renderChildren(node.content, key);

  if (node.type === "taskItem") {
    return (
      <li key={key} className="tuntubuntu-task-item">
        <label aria-hidden="true">
          <input type="checkbox" checked={checked} readOnly />
        </label>
        <div>{children}</div>
      </li>
    );
  }

  return <li key={key}>{children}</li>;
}

function renderNode(node: JSONContent, key: string): React.ReactNode {
  if (node.type === "text") {
    return renderTextWithMarks(node, key);
  }

  if (node.type === "doc") {
    return <Fragment key={key}>{renderChildren(node.content, key)}</Fragment>;
  }

  if (node.type === "paragraph") {
    return <p key={key}>{renderChildren(node.content, key)}</p>;
  }

  if (node.type === "heading") {
    const level = typeof node.attrs?.level === "number" ? node.attrs.level : 2;

    if (level === 1) {
      return <h1 key={key}>{renderChildren(node.content, key)}</h1>;
    }

    if (level === 2) {
      return <h2 key={key}>{renderChildren(node.content, key)}</h2>;
    }

    return <h3 key={key}>{renderChildren(node.content, key)}</h3>;
  }

  if (node.type === "bulletList") {
    return <ul key={key}>{renderChildren(node.content, key)}</ul>;
  }

  if (node.type === "orderedList") {
    return <ol key={key}>{renderChildren(node.content, key)}</ol>;
  }

  if (node.type === "listItem" || node.type === "taskItem") {
    return renderListItem(node, key);
  }

  if (node.type === "taskList") {
    return (
      <ul key={key} data-type="taskList" className="tuntubuntu-task-list">
        {renderChildren(node.content, key)}
      </ul>
    );
  }

  if (node.type === "blockquote") {
    return <blockquote key={key}>{renderChildren(node.content, key)}</blockquote>;
  }

  if (node.type === "codeBlock") {
    return (
      <pre key={key}>
        <code>{node.content?.map((child) => child.text ?? "").join("") ?? ""}</code>
      </pre>
    );
  }

  if (node.type === "horizontalRule") {
    return <hr key={key} />;
  }

  if (node.type === "image") {
    const src = typeof node.attrs?.src === "string" ? node.attrs.src : "";
    const alt = typeof node.attrs?.alt === "string" ? node.attrs.alt : "";

    if (!src) {
      return null;
    }

    return (
      <figure key={key}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="tuntubuntu-editor-image" />
      </figure>
    );
  }

  if (node.type === "toggleBlock") {
    const summary = typeof node.attrs?.summary === "string" ? node.attrs.summary : "Toggle";
    const open = typeof node.attrs?.open === "boolean" ? node.attrs.open : true;

    return (
      <details key={key} open={open} className="tuntubuntu-public-toggle">
        <summary>{summary}</summary>
        <div className="pt-3">{renderChildren(node.content, key)}</div>
      </details>
    );
  }

  return node.content?.length ? <Fragment key={key}>{renderChildren(node.content, key)}</Fragment> : null;
}

export function PostContentRenderer({ content }: PostContentRendererProps) {
  const document = normalizeTiptapContent(content);

  return (
    <div className="tuntubuntu-editor tuntubuntu-public-content">
      {renderNode(document, "root")}
    </div>
  );
}
