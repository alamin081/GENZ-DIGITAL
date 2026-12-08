"use client";

import { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SocialShareBarProps {
  readonly url: string;
  readonly title: string;
  readonly inverted?: boolean;
}

export function SocialShareBar({
  url,
  title,
  inverted = false,
}: SocialShareBarProps) {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = [
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      label: "X",
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    },
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
  ] as const;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in non-secure context
    }
  }

  const buttonClass = inverted
    ? "border-surface-dark-border bg-white/5 text-surface-dark-foreground hover:border-accent-cyan-bright/50 hover:text-accent-cyan-bright"
    : "border-border bg-card text-foreground hover:border-brand/40 hover:text-brand";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span
        className={cn(
          "inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider",
          inverted ? "text-surface-dark-muted" : "text-muted-foreground",
        )}
      >
        <Share2 className="size-3.5" aria-hidden="true" />
        Share
      </span>

      {shareLinks.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share article on ${item.label}`}
          className={cn(
            "inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium transition-enterprise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            buttonClass,
          )}
        >
          {item.label}
        </a>
      ))}

      <button
        type="button"
        onClick={handleCopy}
        className={cn(
          "inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium transition-enterprise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          buttonClass,
        )}
      >
        {copied ? (
          <>
            <Check className="size-3.5 text-accent-emerald" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="size-3.5" aria-hidden="true" />
            <span>Copy Link</span>
          </>
        )}
      </button>
    </div>
  );
}
