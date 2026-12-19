"use client";

import { isValidElement, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { CopyButton } from "@/components/CopyButton";

type WithNode<T> = T & { node?: unknown };

function extractText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return extractText(node.props.children);
  return "";
}

export const MARKDOWN_COMPONENTS = {
  h1: ({ node: _node, ...rest }: WithNode<React.ComponentPropsWithoutRef<"h1">>) => (
    <h1 className="mt-8 text-2xl font-bold tracking-tight text-foreground first:mt-0 sm:text-3xl" {...rest} />
  ),
  h2: ({ node: _node, ...rest }: WithNode<React.ComponentPropsWithoutRef<"h2">>) => (
    <h2 className="mt-8 border-b border-border pb-2 text-xl font-semibold tracking-tight text-foreground sm:text-2xl" {...rest} />
  ),
  h3: ({ node: _node, ...rest }: WithNode<React.ComponentPropsWithoutRef<"h3">>) => (
    <h3 className="mt-6 text-lg font-semibold text-foreground sm:text-xl" {...rest} />
  ),
  p: ({ node: _node, ...rest }: WithNode<React.ComponentPropsWithoutRef<"p">>) => (
    <p className="mt-4 leading-7 text-foreground" {...rest} />
  ),
  ul: ({ node: _node, ...rest }: WithNode<React.ComponentPropsWithoutRef<"ul">>) => (
    <ul className="mt-4 list-disc space-y-1.5 pl-6 text-foreground" {...rest} />
  ),
  ol: ({ node: _node, ...rest }: WithNode<React.ComponentPropsWithoutRef<"ol">>) => (
    <ol className="mt-4 list-decimal space-y-1.5 pl-6 text-foreground" {...rest} />
  ),
  li: ({ node: _node, ...rest }: WithNode<React.ComponentPropsWithoutRef<"li">>) => (
    <li className="leading-7" {...rest} />
  ),
  blockquote: ({ node: _node, ...rest }: WithNode<React.ComponentPropsWithoutRef<"blockquote">>) => (
    <blockquote className="mt-4 rounded-r-lg border-l-2 border-accent bg-surface/60 py-2 pl-4 pr-3 italic text-muted" {...rest} />
  ),
  code: ({ node: _node, ...rest }: WithNode<React.ComponentPropsWithoutRef<"code">>) => (
    <code className="rounded bg-surface-raised px-1.5 py-0.5 font-mono text-[0.875em] text-foreground" {...rest} />
  ),
  pre: ({ node: _node, children, ...rest }: WithNode<React.ComponentPropsWithoutRef<"pre">>) => (
    <div className="group relative mt-4 max-w-full">
      <pre
        className="max-w-full overflow-x-auto rounded-xl border border-border bg-surface p-4 pr-20 font-mono text-xs leading-relaxed text-foreground sm:text-sm [&>code]:bg-transparent [&>code]:p-0"
        {...rest}
      >
        {children}
      </pre>
      <CopyButton text={extractText(children)} className="absolute right-2 top-2" />
    </div>
  ),
  a: ({ node: _node, ...rest }: WithNode<React.ComponentPropsWithoutRef<"a">>) => (
    <a className="font-medium text-accent underline underline-offset-2 hover:text-accent-dark" {...rest} />
  ),
  strong: ({ node: _node, ...rest }: WithNode<React.ComponentPropsWithoutRef<"strong">>) => (
    <strong className="font-semibold text-foreground" {...rest} />
  ),
  hr: ({ node: _node, ...rest }: WithNode<React.ComponentPropsWithoutRef<"hr">>) => (
    <hr className="mt-8 border-border" {...rest} />
  ),
  table: ({ node: _node, ...rest }: WithNode<React.ComponentPropsWithoutRef<"table">>) => (
    <div className="mt-4 max-w-full overflow-x-auto rounded-xl border border-border">
      <table className="w-full border-collapse text-left text-sm" {...rest} />
    </div>
  ),
  thead: ({ node: _node, ...rest }: WithNode<React.ComponentPropsWithoutRef<"thead">>) => (
    <thead className="border-b border-border bg-surface-raised/60" {...rest} />
  ),
  th: ({ node: _node, ...rest }: WithNode<React.ComponentPropsWithoutRef<"th">>) => (
    <th className="p-2.5 font-semibold text-foreground" {...rest} />
  ),
  td: ({ node: _node, ...rest }: WithNode<React.ComponentPropsWithoutRef<"td">>) => (
    <td className="border-b border-border p-2.5 text-foreground" {...rest} />
  ),
  input: ({ node: _node, ...rest }: WithNode<React.ComponentPropsWithoutRef<"input">>) => (
    <input className="mr-2 align-middle" {...rest} disabled />
  ),
};

export interface MarkdownProps {
  children: string;
  className?: string;
}

export function Markdown({ children, className }: MarkdownProps) {
  return (
    <div className={className}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={MARKDOWN_COMPONENTS}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
