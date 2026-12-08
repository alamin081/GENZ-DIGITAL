import type { BlogTocItem, MdxBlock } from "@/types";

export interface ParsedFrontmatter {
  readonly data: Readonly<Record<string, string | readonly string[] | boolean>>;
  readonly body: string;
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~[\]()]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function unquote(value: string): string {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

/**
 * Lightweight, zero-dependency YAML frontmatter parser supporting
 * strings, booleans, inline arrays (`[a, b]`), and multiline YAML lists (`- item`).
 */
export function parseFrontmatter(raw: string): ParsedFrontmatter {
  const normalized = raw.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { data: {}, body: normalized.trim() };
  }

  const endIndex = normalized.indexOf("\n---\n", 4);
  if (endIndex === -1) {
    return { data: {}, body: normalized.trim() };
  }

  const yamlBlock = normalized.slice(4, endIndex);
  const body = normalized.slice(endIndex + 5).trim();
  const data: Record<string, string | string[] | boolean> = {};

  const lines = yamlBlock.split("\n");
  let currentListKey: string | null = null;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }

    if (trimmed.startsWith("- ") && currentListKey) {
      const existing = data[currentListKey];
      if (Array.isArray(existing)) {
        existing.push(unquote(trimmed.slice(2)));
      }
      continue;
    }

    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) {
      currentListKey = null;
      continue;
    }

    const key = line.slice(0, colonIdx).trim();
    const rawVal = line.slice(colonIdx + 1).trim();

    if (!rawVal) {
      data[key] = [];
      currentListKey = key;
      continue;
    }

    currentListKey = null;

    if (rawVal === "true") {
      data[key] = true;
    } else if (rawVal === "false") {
      data[key] = false;
    } else if (rawVal.startsWith("[") && rawVal.endsWith("]")) {
      const inner = rawVal.slice(1, -1).trim();
      data[key] = inner
        ? inner.split(",").map((part) => unquote(part))
        : [];
    } else {
      data[key] = unquote(rawVal);
    }
  }

  return { data, body };
}

export function estimateReadingTime(body: string): {
  readonly wordCount: number;
  readonly readingTimeMinutes: number;
} {
  const plainText = body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_`|[\]()]/g, " ");
  const words = plainText
    .split(/\s+/)
    .filter((token) => token.length > 0);
  const wordCount = words.length;
  const readingTimeMinutes = Math.max(3, Math.ceil(wordCount / 210));
  return { wordCount, readingTimeMinutes };
}

/**
 * Parses clean MDX/Markdown prose into typed AST blocks and extracts
 * H2/H3 Table of Contents entries with unique anchor IDs.
 */
export function parseMdxBody(body: string): {
  readonly blocks: readonly MdxBlock[];
  readonly toc: readonly BlogTocItem[];
} {
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  const blocks: MdxBlock[] = [];
  const toc: BlogTocItem[] = [];
  const usedIds = new Map<string, number>();

  let i = 0;

  while (i < lines.length) {
    const line = lines[i] ?? "";
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,})$/.test(trimmed)) {
      blocks.push({ type: "hr" });
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith("```")) {
      const language = trimmed.slice(3).trim() || "text";
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !(lines[i] ?? "").trim().startsWith("```")) {
        codeLines.push(lines[i] ?? "");
        i++;
      }
      i++; // consume closing ```
      blocks.push({
        type: "code",
        language,
        code: codeLines.join("\n"),
      });
      continue;
    }

    // MDX Callout component: <Callout variant="note" title="...">...</Callout>
    const calloutOpen = trimmed.match(
      /^<Callout(?:\s+variant="(note|tip|important)")?\s+title="([^"]+)">$/,
    );
    if (calloutOpen) {
      const variant = (calloutOpen[1] as "note" | "tip" | "important" | undefined) ?? "note";
      const title = calloutOpen[2] ?? "Engineering Note";
      const bodyLines: string[] = [];
      i++;
      while (i < lines.length && (lines[i] ?? "").trim() !== "</Callout>") {
        bodyLines.push((lines[i] ?? "").trim());
        i++;
      }
      i++; // consume </Callout>
      blocks.push({
        type: "callout",
        variant,
        title,
        body: bodyLines.filter(Boolean).join(" "),
      });
      continue;
    }

    // Headings (## and ###)
    const headingMatch = trimmed.match(/^(#{2,3})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1]?.length === 3 ? 3 : 2;
      const text = (headingMatch[2] ?? "").trim();
      const baseId = slugifyHeading(text) || `section-${toc.length + 1}`;
      const count = usedIds.get(baseId) ?? 0;
      usedIds.set(baseId, count + 1);
      const id = count === 0 ? baseId : `${baseId}-${count + 1}`;

      blocks.push({ type: "heading", level, id, text });
      toc.push({ id, text, level });
      i++;
      continue;
    }

    // Markdown table
    if (
      trimmed.startsWith("|") &&
      i + 1 < lines.length &&
      /^\|[\s:|-]+\|$/.test((lines[i + 1] ?? "").trim())
    ) {
      const parseRow = (rowLine: string): string[] =>
        rowLine
          .trim()
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((cell) => cell.trim());

      const headers = parseRow(trimmed);
      i += 2; // skip header & divider
      const rows: string[][] = [];
      while (i < lines.length && (lines[i] ?? "").trim().startsWith("|")) {
        rows.push(parseRow(lines[i] ?? ""));
        i++;
      }
      blocks.push({ type: "table", headers, rows });
      continue;
    }

    // Blockquote
    if (trimmed.startsWith("> ")) {
      const quoteLines: string[] = [];
      while (i < lines.length && (lines[i] ?? "").trim().startsWith("> ")) {
        quoteLines.push((lines[i] ?? "").trim().slice(2));
        i++;
      }
      blocks.push({ type: "blockquote", text: quoteLines.join(" ") });
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test((lines[i] ?? "").trim())) {
        items.push((lines[i] ?? "").trim().replace(/^[-*]\s+/, ""));
        i++;
      }
      blocks.push({ type: "list", ordered: false, items });
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test((lines[i] ?? "").trim())) {
        items.push((lines[i] ?? "").trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push({ type: "list", ordered: true, items });
      continue;
    }

    // Paragraph (join consecutive non-special lines)
    const paraLines: string[] = [];
    while (i < lines.length) {
      const cur = (lines[i] ?? "").trim();
      if (
        !cur ||
        cur.startsWith("#") ||
        cur.startsWith("```") ||
        cur.startsWith("<Callout") ||
        cur.startsWith("> ") ||
        cur.startsWith("|") ||
        /^[-*]\s+/.test(cur) ||
        /^\d+\.\s+/.test(cur) ||
        /^(-{3,}|\*{3,})$/.test(cur)
      ) {
        break;
      }
      paraLines.push(cur);
      i++;
    }
    if (paraLines.length > 0) {
      blocks.push({ type: "paragraph", text: paraLines.join(" ") });
    }
  }

  return { blocks, toc };
}
