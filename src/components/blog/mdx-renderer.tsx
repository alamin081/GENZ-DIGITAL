import Link from "next/link";
import type { ReactNode } from "react";
import { AlertCircle, Info, Lightbulb } from "lucide-react";
import { cn } from "@/lib/utils";
import type { MdxBlock } from "@/types";

/**
 * Safely parses inline markdown tokens (`**bold**`, `` `code` ``, `[label](href)`)
 * into pure React elements without dangerouslySetInnerHTML.
 */
function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push(
        <strong key={`b-${keyIdx++}`} className="font-semibold text-foreground">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      nodes.push(
        <code
          key={`c-${keyIdx++}`}
          className="rounded-sm border border-border bg-surface-subtle px-1.5 py-0.5 font-mono text-[0.85em] text-foreground"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith("[")) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const label = linkMatch[1] ?? token;
        const href = linkMatch[2] ?? "#";
        if (href.startsWith("/") && !href.startsWith("//")) {
          nodes.push(
            <Link
              key={`l-${keyIdx++}`}
              href={href}
              className="font-medium text-brand underline decoration-brand/35 underline-offset-4 transition-enterprise hover:decoration-brand"
            >
              {label}
            </Link>,
          );
        } else if (/^(https?:\/\/|mailto:)/i.test(href)) {
          nodes.push(
            <a
              key={`l-${keyIdx++}`}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-brand underline decoration-brand/35 underline-offset-4 transition-enterprise hover:decoration-brand"
            >
              {label}
            </a>,
          );
        } else {
          nodes.push(label);
        }
      } else {
        nodes.push(token);
      }
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

export interface MdxRendererProps {
  readonly blocks: readonly MdxBlock[];
}

export function MdxRenderer({ blocks }: MdxRendererProps) {
  return (
    <div className="space-y-6 text-base leading-relaxed text-muted-foreground">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading":
            if (block.level === 2) {
              return (
                <h2
                  key={block.id}
                  id={block.id}
                  className="scroll-mt-28 border-t border-border/70 pt-8 text-2xl font-semibold tracking-tight text-foreground first:border-t-0 first:pt-0 sm:text-[1.65rem]"
                >
                  {block.text}
                </h2>
              );
            }
            return (
              <h3
                key={block.id}
                id={block.id}
                className="scroll-mt-28 pt-2 text-lg font-semibold tracking-tight text-foreground sm:text-xl"
              >
                {block.text}
              </h3>
            );

          case "paragraph":
            return (
              <p key={`p-${index}`} className="leading-[1.8]">
                {renderInline(block.text)}
              </p>
            );

          case "list":
            if (block.ordered) {
              return (
                <ol
                  key={`ol-${index}`}
                  className="space-y-2.5 pl-6 list-decimal marker:font-mono marker:text-xs marker:font-semibold marker:text-brand"
                >
                  {block.items.map((item) => (
                    <li key={item} className="pl-1 leading-[1.75]">
                      {renderInline(item)}
                    </li>
                  ))}
                </ol>
              );
            }
            return (
              <ul
                key={`ul-${index}`}
                className="space-y-2.5 pl-6 list-disc marker:text-brand"
              >
                {block.items.map((item) => (
                  <li key={item} className="pl-1 leading-[1.75]">
                    {renderInline(item)}
                  </li>
                ))}
              </ul>
            );

          case "blockquote":
            return (
              <blockquote
                key={`bq-${index}`}
                className="border-l-2 border-brand bg-surface-subtle/60 px-5 py-4 text-foreground/90 italic"
              >
                {renderInline(block.text)}
              </blockquote>
            );

          case "callout": {
            const Icon =
              block.variant === "important"
                ? AlertCircle
                : block.variant === "tip"
                  ? Lightbulb
                  : Info;

            return (
              <aside
                key={`callout-${index}`}
                aria-label={block.title}
                className={cn(
                  "rounded-lg border p-5",
                  block.variant === "important" &&
                    "border-status-warning/35 bg-status-warning-subtle/40",
                  block.variant === "tip" &&
                    "border-brand/25 bg-brand-tint/60",
                  block.variant === "note" && "border-border bg-surface-subtle",
                )}
              >
                <div className="mb-2 flex items-center gap-2">
                  <Icon
                    aria-hidden="true"
                    className={cn(
                      "size-4 shrink-0",
                      block.variant === "important"
                        ? "text-status-warning"
                        : "text-brand",
                    )}
                  />
                  <p className="text-sm font-semibold text-foreground">
                    {block.title}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-foreground/85">
                  {renderInline(block.body)}
                </p>
              </aside>
            );
          }

          case "code":
            return (
              <div
                key={`code-${index}`}
                className="overflow-hidden rounded-lg border border-surface-dark-border bg-surface-dark text-surface-dark-foreground"
              >
                <div className="flex items-center justify-between border-b border-surface-dark-border px-4 py-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-accent-cyan-bright">
                    {block.language}
                  </span>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-surface-dark-foreground/95">
                  <code>{block.code}</code>
                </pre>
              </div>
            );

          case "table":
            return (
              <div
                key={`tbl-${index}`}
                className="overflow-x-auto rounded-lg border border-border bg-card shadow-enterprise-xs"
              >
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-border bg-surface-subtle text-xs uppercase tracking-wider text-muted-foreground">
                    <tr>
                      {block.headers.map((header) => (
                        <th
                          key={header}
                          scope="col"
                          className="px-4 py-3 font-medium"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/80">
                    {block.rows.map((row, rowIdx) => (
                      <tr key={`row-${rowIdx}`}>
                        {row.map((cell, cellIdx) => (
                          <td
                            key={`cell-${rowIdx}-${cellIdx}`}
                            className={cn(
                              "px-4 py-3 text-xs leading-relaxed sm:text-sm",
                              cellIdx === 0
                                ? "font-medium text-foreground"
                                : "text-muted-foreground",
                            )}
                          >
                            {renderInline(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case "hr":
            return <hr key={`hr-${index}`} className="my-8 border-border" />;
        }
      })}
    </div>
  );
}
