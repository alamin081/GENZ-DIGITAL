"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function BlogNewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "submitted">("idle");
  const [submittedEmail, setSubmittedEmail] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();

    if (!EMAIL_PATTERN.test(trimmed)) {
      setStatus("error");
      return;
    }

    setSubmittedEmail(trimmed);
    setStatus("submitted");
    setEmail("");
  }

  const mailtoSubject = encodeURIComponent(
    "Subscribe to GENZ DIGITAL Engineering Blog Updates",
  );
  const mailtoBody = encodeURIComponent(
    `Hello GENZ DIGITAL team,\n\nPlease add ${submittedEmail} to your engineering blog and architecture notes updates list.\n`,
  );
  const mailtoHref = `mailto:${siteConfig.contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

  return (
    <div className="mt-8 max-w-md">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-3 sm:flex-row sm:items-center"
      >
        <div className="relative flex-1">
          <label htmlFor="blog-newsletter-email" className="sr-only">
            Email address for engineering updates
          </label>
          <input
            id="blog-newsletter-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (status === "error") {
                setStatus("idle");
              }
            }}
            placeholder="Enter your email"
            aria-invalid={status === "error"}
            aria-describedby="blog-newsletter-hint"
            className="h-11 w-full rounded-lg border border-border-strong bg-white px-4 text-sm text-foreground shadow-enterprise-xs placeholder:text-muted-foreground transition-enterprise focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>

        <button
          type="submit"
          className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-enterprise-sm transition-enterprise hover:bg-brand-cobalt-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:translate-y-px"
        >
          Subscribe
        </button>
      </form>

      <div id="blog-newsletter-hint" aria-live="polite" className="mt-2.5">
        {status === "error" ? (
          <p className="text-xs font-medium text-destructive">
            Please enter a valid work or personal email address.
          </p>
        ) : status === "submitted" ? (
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-brand-border bg-brand-tint/80 px-3 py-2 text-xs text-foreground">
            <CheckCircle2
              className="size-4 shrink-0 text-accent-emerald"
              aria-hidden="true"
            />
            <span>
              Request prepared for{" "}
              <strong className="font-semibold">{submittedEmail}</strong>.
            </span>
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-1 font-semibold text-brand-deep underline underline-offset-2 hover:text-brand"
            >
              <Mail className="size-3.5" aria-hidden="true" />
              Confirm via email
            </a>
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            We care about your data in our{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-brand-deep underline decoration-brand-deep/40 underline-offset-2 transition-enterprise hover:text-brand"
            >
              privacy policy
            </Link>
            .
          </p>
        )}
      </div>
    </div>
  );
}
