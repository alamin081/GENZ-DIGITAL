import type { JsonLdDocument } from "@/lib/structured-data";

export interface JsonLdProps {
  readonly data: JsonLdDocument | readonly JsonLdDocument[];
}

/**
 * Safely serializes structured data into JSON-LD, escaping HTML-sensitive
 * characters and JS line separators to prevent script-tag breakout.
 */
function safeSerializeJsonLd(
  data: JsonLdDocument | readonly JsonLdDocument[],
): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export function JsonLd({ data }: JsonLdProps) {
  const json = safeSerializeJsonLd(data);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
