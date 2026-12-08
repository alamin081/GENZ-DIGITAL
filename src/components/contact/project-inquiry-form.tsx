"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Mail,
  Send,
  ShieldCheck,
} from "lucide-react";
import { Badge, Button, Panel } from "@/components/ui";
import {
  contactServiceOptions,
  preferredContactMethods,
  type ContactDeliveryConfig,
  type ContactServiceOption,
  type PreferredContactMethod,
} from "@/config/contact";
import { cn } from "@/lib/utils";

export interface ProjectInquiryFormProps {
  readonly deliveryConfig: ContactDeliveryConfig;
}

interface FormValues {
  name: string;
  email: string;
  company: string;
  phone: string;
  preferredContact: PreferredContactMethod;
  services: ContactServiceOption[];
  description: string;
  // Spam honeypot field — must stay empty
  companyWebsite: string;
}

type FieldErrorKey =
  | "name"
  | "email"
  | "phone"
  | "services"
  | "description"
  | "form";

type FieldErrors = Partial<Record<FieldErrorKey, string>>;

type SubmissionOutcome =
  | { readonly kind: "idle" }
  | { readonly kind: "submitting" }
  | { readonly kind: "delivered-external"; readonly summary: string }
  | {
      readonly kind: "ready-mailto";
      readonly mailtoHref: string;
      readonly summary: string;
    }
  | { readonly kind: "validated-draft"; readonly summary: string }
  | {
      readonly kind: "delivery-error";
      readonly message: string;
      readonly summary: string;
    };

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  company: "",
  phone: "",
  preferredContact: "email",
  services: [],
  description: "",
  companyWebsite: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d\s().-]{7,25}$/;
const MIN_DWELL_MS = 1800;
const SUBMIT_COOLDOWN_MS = 8000;

function formatInquiryBrief(values: FormValues): string {
  const methodLabel =
    preferredContactMethods.find((m) => m.id === values.preferredContact)
      ?.label ?? values.preferredContact;

  return [
    "GENZ DIGITAL — Project Consultation Inquiry",
    "-------------------------------------------",
    `Name: ${values.name.trim()}`,
    `Business Email: ${values.email.trim()}`,
    `Company / Organization: ${values.company.trim() || "Not specified"}`,
    `Phone Number: ${values.phone.trim() || "Not specified"}`,
    `Preferred Contact Method: ${methodLabel}`,
    `Selected Services: ${values.services.join(", ")}`,
    "",
    "Project Description:",
    values.description.trim(),
  ].join("\n");
}

function buildMailtoHref(address: string, values: FormValues): string {
  const primaryService = values.services[0] ?? "Project Consultation";
  const subject = encodeURIComponent(
    `[GENZ DIGITAL Inquiry] ${primaryService} — ${values.company.trim() || values.name.trim()}`,
  );
  const body = encodeURIComponent(formatInquiryBrief(values));
  return `mailto:${address}?subject=${subject}&body=${body}`;
}

export function ProjectInquiryForm({
  deliveryConfig,
}: ProjectInquiryFormProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [outcome, setOutcome] = useState<SubmissionOutcome>({ kind: "idle" });
  const [copied, setCopied] = useState(false);

  const mountedAtRef = useRef<number>(0);
  const lastSubmitAtRef = useRef<number>(0);

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  function toggleService(option: ContactServiceOption) {
    setValues((prev) => {
      const exists = prev.services.includes(option);
      const nextServices = exists
        ? prev.services.filter((item) => item !== option)
        : [...prev.services, option];
      return { ...prev, services: nextServices };
    });
    setErrors((prev) => ({ ...prev, services: undefined, form: undefined }));
  }

  function validate(current: FormValues): FieldErrors {
    const nextErrors: FieldErrors = {};

    if (current.services.length === 0) {
      nextErrors.services = "Please select at least one service area.";
    }

    if (current.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name (at least 2 characters).";
    }

    if (!EMAIL_PATTERN.test(current.email.trim())) {
      nextErrors.email = "Please enter a valid business email address.";
    }

    const trimmedPhone = current.phone.trim();
    if (current.preferredContact === "phone" && !trimmedPhone) {
      nextErrors.phone =
        "Please provide a phone number when Phone Call is selected.";
    } else if (trimmedPhone && !PHONE_PATTERN.test(trimmedPhone)) {
      nextErrors.phone =
        "Please enter a valid phone number (digits, spaces, +, -, or parentheses).";
    }

    if (current.description.trim().length < 20) {
      nextErrors.description =
        "Please include at least 20 characters describing your objectives, scope, or site context.";
    }

    return nextErrors;
  }

  async function handleCopyBrief(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable in restricted environments
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Spam check 1: Hidden honeypot must remain empty
    if (values.companyWebsite.trim().length > 0) {
      return;
    }

    const now = Date.now();

    // Spam check 2: Guard against instant scripted submission
    if (now - mountedAtRef.current < MIN_DWELL_MS) {
      setErrors({
        form: "Please take a moment to review your inquiry details before submitting.",
      });
      return;
    }

    // Spam check 3: Client-side cooldown between rapid submissions
    if (
      lastSubmitAtRef.current > 0 &&
      now - lastSubmitAtRef.current < SUBMIT_COOLDOWN_MS
    ) {
      setErrors({
        form: "Please wait a few seconds before submitting another inquiry.",
      });
      return;
    }

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setOutcome({ kind: "idle" });
      return;
    }

    setErrors({});
    lastSubmitAtRef.current = now;
    const summary = formatInquiryBrief(values);

    // Mode A: Explicitly configured external static form endpoint
    if (
      deliveryConfig.mode === "external-endpoint" &&
      deliveryConfig.externalEndpoint
    ) {
      setOutcome({ kind: "submitting" });
      try {
        const response = await fetch(deliveryConfig.externalEndpoint, {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            company: values.company.trim(),
            phone: values.phone.trim(),
            preferredContact: values.preferredContact,
            services: values.services,
            description: values.description.trim(),
            source: "genz-digital-contact-page",
          }),
        });

        if (!response.ok) {
          setOutcome({
            kind: "delivery-error",
            message: `The configured form service returned HTTP ${response.status}. Your inquiry was not confirmed as delivered — you can retry or copy the formatted brief below.`,
            summary,
          });
          return;
        }

        setOutcome({ kind: "delivered-external", summary });
        setValues(INITIAL_VALUES);
      } catch {
        setOutcome({
          kind: "delivery-error",
          message:
            "Could not reach the configured external form service. Nothing was stored locally — please retry or copy your formatted inquiry brief below.",
          summary,
        });
      }
      return;
    }

    // Mode B: Explicitly configured corporate mailto address
    if (deliveryConfig.mode === "mailto" && deliveryConfig.mailtoAddress) {
      const mailtoHref = buildMailtoHref(deliveryConfig.mailtoAddress, values);
      setOutcome({ kind: "ready-mailto", mailtoHref, summary });
      return;
    }

    // Mode C: No external service or inbox configured yet — NEVER pretend delivery!
    setOutcome({ kind: "validated-draft", summary });
  }

  const submitLabel =
    deliveryConfig.mode === "external-endpoint"
      ? outcome.kind === "submitting"
        ? "Sending Inquiry..."
        : "Submit Project Inquiry"
      : deliveryConfig.mode === "mailto"
        ? "Prepare Email Inquiry"
        : "Validate & Format Inquiry Brief";

  return (
    <Panel variant="default" className="space-y-6 p-6 sm:p-8">
      <div className="space-y-2 border-b border-border pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            Project Inquiry Form
          </h2>
          <Badge
            variant={
              deliveryConfig.mode === "external-endpoint"
                ? "success"
                : deliveryConfig.mode === "mailto"
                  ? "info"
                  : "warning"
            }
          >
            {deliveryConfig.mode === "external-endpoint"
              ? "External Form Connected"
              : deliveryConfig.mode === "mailto"
                ? "Email Client Handoff"
                : "Delivery Endpoint Pending Configuration"}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground">
          Complete the fields below to outline your project scope. Fields marked
          with <span className="font-semibold text-foreground">*</span> are
          required.
        </p>
      </div>

      {/* Explicit Transparency Notice when no external submission service is configured */}
      {deliveryConfig.mode === "draft-only" ? (
        <div
          role="note"
          className="flex items-start gap-3 rounded-md border border-status-warning/35 bg-status-warning-subtle/40 p-4"
        >
          <Info
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-status-warning"
          />
          <p className="text-xs leading-relaxed text-foreground/90">
            <strong className="font-semibold text-foreground">
              Static Site Notice:
            </strong>{" "}
            Direct submission is not yet connected to a live email inbox or
            external form service. Submitting this form validates your details
            and prepares a copy-ready project brief without transmitting or
            storing your data. Configure{" "}
            <code className="rounded-sm bg-card px-1 py-0.5 font-mono text-[11px]">
              NEXT_PUBLIC_CONTACT_FORM_ENDPOINT
            </code>{" "}
            or{" "}
            <code className="rounded-sm bg-card px-1 py-0.5 font-mono text-[11px]">
              NEXT_PUBLIC_CONTACT_EMAIL
            </code>{" "}
            to enable live delivery.
          </p>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="space-y-7">
        {/* Spam-conscious hidden honeypot field */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
        >
          <label htmlFor="company-website-hp">Company Website</label>
          <input
            id="company-website-hp"
            name="companyWebsite"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.companyWebsite}
            onChange={(event) =>
              setValues((prev) => ({
                ...prev,
                companyWebsite: event.target.value,
              }))
            }
          />
        </div>

        {/* Form-level alert */}
        {errors.form ? (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-md border border-destructive/40 bg-destructive/10 p-3.5 text-xs text-destructive"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>{errors.form}</span>
          </div>
        ) : null}

        {/* 1. Service Selection (11 Options) */}
        <fieldset className="space-y-3" aria-describedby={errors.services ? "services-error" : undefined}>
          <legend className="text-sm font-semibold text-foreground">
            Service Selection <span className="text-destructive">*</span>
          </legend>
          <p className="text-xs text-muted-foreground">
            Select one or more areas relevant to your project or consultation.
          </p>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {contactServiceOptions.map((option) => {
              const checked = values.services.includes(option);
              const inputId = `service-${option.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

              return (
                <label
                  key={option}
                  htmlFor={inputId}
                  className={cn(
                    "flex cursor-pointer items-center gap-2.5 rounded-md border px-3 py-2.5 text-xs font-medium transition-enterprise",
                    checked
                      ? "border-brand bg-brand-tint text-foreground"
                      : "border-border bg-card text-foreground/85 hover:border-brand/40 hover:bg-surface-subtle",
                  )}
                >
                  <input
                    id={inputId}
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleService(option)}
                    className="size-4 rounded-xs border-border text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  <span>{option}</span>
                </label>
              );
            })}
          </div>

          {errors.services ? (
            <p
              id="services-error"
              role="alert"
              className="text-xs font-medium text-destructive"
            >
              {errors.services}
            </p>
          ) : null}
        </fieldset>

        {/* 2. Contact Person Details */}
        <div className="grid gap-5 sm:grid-cols-2">
          {/* Name Field */}
          <div className="space-y-1.5">
            <label
              htmlFor="contact-name"
              className="block text-sm font-medium text-foreground"
            >
              Full Name <span className="text-destructive">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={100}
              value={values.name}
              onChange={(event) => {
                setValues((prev) => ({ ...prev, name: event.target.value }));
                setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              placeholder="Your full name"
              className={cn(
                "h-10 w-full rounded-md border bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                errors.name ? "border-destructive" : "border-border",
              )}
            />
            {errors.name ? (
              <p
                id="contact-name-error"
                role="alert"
                className="text-xs text-destructive"
              >
                {errors.name}
              </p>
            ) : null}
          </div>

          {/* Business Email Field */}
          <div className="space-y-1.5">
            <label
              htmlFor="contact-email"
              className="block text-sm font-medium text-foreground"
            >
              Business Email <span className="text-destructive">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={160}
              value={values.email}
              onChange={(event) => {
                setValues((prev) => ({ ...prev, email: event.target.value }));
                setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? "contact-email-error" : undefined
              }
              placeholder="name@company.com"
              className={cn(
                "h-10 w-full rounded-md border bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                errors.email ? "border-destructive" : "border-border",
              )}
            />
            {errors.email ? (
              <p
                id="contact-email-error"
                role="alert"
                className="text-xs text-destructive"
              >
                {errors.email}
              </p>
            ) : null}
          </div>

          {/* Company Name Field */}
          <div className="space-y-1.5">
            <label
              htmlFor="contact-company"
              className="block text-sm font-medium text-foreground"
            >
              Company / Organization Name
            </label>
            <input
              id="contact-company"
              name="company"
              type="text"
              autoComplete="organization"
              maxLength={140}
              value={values.company}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, company: event.target.value }))
              }
              placeholder="Organization or startup name"
              className="h-10 w-full rounded-md border border-border bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>

          {/* Phone Number Field */}
          <div className="space-y-1.5">
            <label
              htmlFor="contact-phone"
              className="block text-sm font-medium text-foreground"
            >
              Phone Number{" "}
              {values.preferredContact === "phone" ? (
                <span className="text-destructive">*</span>
              ) : (
                <span className="text-xs font-normal text-muted-foreground">
                  (Optional)
                </span>
              )}
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required={values.preferredContact === "phone"}
              maxLength={40}
              value={values.phone}
              onChange={(event) => {
                setValues((prev) => ({ ...prev, phone: event.target.value }));
                setErrors((prev) => ({ ...prev, phone: undefined }));
              }}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={
                errors.phone ? "contact-phone-error" : undefined
              }
              placeholder="+880 / international phone number"
              className={cn(
                "h-10 w-full rounded-md border bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                errors.phone ? "border-destructive" : "border-border",
              )}
            />
            {errors.phone ? (
              <p
                id="contact-phone-error"
                role="alert"
                className="text-xs text-destructive"
              >
                {errors.phone}
              </p>
            ) : null}
          </div>
        </div>

        {/* 3. Preferred Contact Method */}
        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-foreground">
            Preferred Contact Method <span className="text-destructive">*</span>
          </legend>

          <div className="grid gap-3 sm:grid-cols-3">
            {preferredContactMethods.map((method) => {
              const selected = values.preferredContact === method.id;
              return (
                <label
                  key={method.id}
                  htmlFor={`contact-method-${method.id}`}
                  className={cn(
                    "flex cursor-pointer items-start gap-2.5 rounded-md border p-3.5 transition-enterprise",
                    selected
                      ? "border-brand bg-brand-tint"
                      : "border-border bg-card hover:border-brand/40",
                  )}
                >
                  <input
                    id={`contact-method-${method.id}`}
                    name="preferredContact"
                    type="radio"
                    value={method.id}
                    checked={selected}
                    onChange={() => {
                      setValues((prev) => ({
                        ...prev,
                        preferredContact: method.id,
                      }));
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    className="mt-0.5 size-4 border-border text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  <span className="space-y-0.5">
                    <span className="block text-xs font-semibold text-foreground">
                      {method.label}
                    </span>
                    <span className="block text-[11px] leading-snug text-muted-foreground">
                      {method.description}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* 4. Project Description Field */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="contact-description"
              className="block text-sm font-medium text-foreground"
            >
              Project Description <span className="text-destructive">*</span>
            </label>
            <span className="font-mono text-[11px] text-muted-foreground">
              {values.description.length} / 2500
            </span>
          </div>
          <textarea
            id="contact-description"
            name="description"
            rows={5}
            required
            maxLength={2500}
            value={values.description}
            onChange={(event) => {
              setValues((prev) => ({
                ...prev,
                description: event.target.value,
              }));
              setErrors((prev) => ({ ...prev, description: undefined }));
            }}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description
                ? "contact-description-error"
                : "contact-description-hint"
            }
            placeholder="Briefly describe your operational goals, number of sites/users, existing software or infrastructure to integrate, and desired timeline..."
            className={cn(
              "w-full rounded-md border bg-card px-3 py-2.5 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              errors.description ? "border-destructive" : "border-border",
            )}
          />
          {errors.description ? (
            <p
              id="contact-description-error"
              role="alert"
              className="text-xs text-destructive"
            >
              {errors.description}
            </p>
          ) : (
            <p
              id="contact-description-hint"
              className="text-xs text-muted-foreground"
            >
              Avoid pasting passwords, private API keys, or sensitive personal
              identifiers in initial inquiry forms.
            </p>
          )}
        </div>

        {/* Submit Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
          <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck
              className="size-4 shrink-0 text-accent-emerald"
              aria-hidden="true"
            />
            <span>Client-side validated • Zero third-party ad trackers</span>
          </p>

          <Button
            type="submit"
            size="lg"
            disabled={outcome.kind === "submitting"}
          >
            <Send className="size-4" aria-hidden="true" />
            {submitLabel}
          </Button>
        </div>
      </form>

      {/* Honest Outcome Feedback Region */}
      <div aria-live="polite" className="space-y-4">
        {outcome.kind === "delivered-external" ? (
          <div className="rounded-lg border border-status-success/35 bg-status-success-subtle/40 p-5 space-y-3">
            <div className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 size-5 shrink-0 text-status-success"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="text-sm font-semibold text-foreground">
                  Inquiry Delivered to Configured Contact Service
                </p>
                <p className="text-xs leading-relaxed text-foreground/85">
                  Your project inquiry was accepted by GENZ DIGITAL&apos;s
                  configured form endpoint. You can also copy a record of your
                  submitted brief below.
                </p>
              </div>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => handleCopyBrief(outcome.summary)}
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-accent-emerald" aria-hidden="true" />
                  Copied Brief
                </>
              ) : (
                <>
                  <Copy className="size-3.5" aria-hidden="true" />
                  Copy Copy of Brief
                </>
              )}
            </Button>
          </div>
        ) : null}

        {outcome.kind === "ready-mailto" ? (
          <div className="rounded-lg border border-status-info/35 bg-status-info-subtle/40 p-5 space-y-4">
            <div className="flex items-start gap-2.5">
              <Mail
                className="mt-0.5 size-5 shrink-0 text-status-info"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="text-sm font-semibold text-foreground">
                  Email Draft Ready — Send via Your Email Client
                </p>
                <p className="text-xs leading-relaxed text-foreground/85">
                  Because this website operates without a backend database, your
                  inquiry has not been stored on our server. Click below to open
                  your default email client with your pre-filled brief, or copy
                  the formatted text for webmail.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button asChild size="sm">
                <a href={outcome.mailtoHref}>
                  <Mail className="size-3.5" aria-hidden="true" />
                  Open in Email Client
                </a>
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleCopyBrief(outcome.summary)}
              >
                {copied ? (
                  <>
                    <Check className="size-3.5 text-accent-emerald" aria-hidden="true" />
                    Copied Brief
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" aria-hidden="true" />
                    Copy Formatted Brief
                  </>
                )}
              </Button>
            </div>
          </div>
        ) : null}

        {outcome.kind === "validated-draft" ? (
          <div className="rounded-lg border border-status-warning/40 bg-status-warning-subtle/40 p-5 space-y-4">
            <div className="flex items-start gap-2.5">
              <Info
                className="mt-0.5 size-5 shrink-0 text-status-warning"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="text-sm font-semibold text-foreground">
                  Inquiry Brief Validated — Not Yet Sent or Stored
                </p>
                <p className="text-xs leading-relaxed text-foreground/90">
                  No external form endpoint or corporate email address is
                  currently configured on this site, so{" "}
                  <strong>nothing has been transmitted or saved</strong>. Copy
                  your formatted project brief below to send directly once
                  official GENZ DIGITAL contact channels are published.
                </p>
              </div>
            </div>

            <pre className="max-h-56 overflow-auto rounded-md border border-border bg-card p-3.5 font-mono text-xs leading-relaxed text-foreground">
              {outcome.summary}
            </pre>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => handleCopyBrief(outcome.summary)}
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-accent-emerald" aria-hidden="true" />
                  Copied Formatted Brief
                </>
              ) : (
                <>
                  <Copy className="size-3.5" aria-hidden="true" />
                  Copy Formatted Inquiry Brief
                </>
              )}
            </Button>
          </div>
        ) : null}

        {outcome.kind === "delivery-error" ? (
          <div
            role="alert"
            className="rounded-lg border border-destructive/40 bg-destructive/10 p-5 space-y-3"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle
                className="mt-0.5 size-5 shrink-0 text-destructive"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="text-sm font-semibold text-foreground">
                  Submission Could Not Be Delivered
                </p>
                <p className="text-xs leading-relaxed text-foreground/85">
                  {outcome.message}
                </p>
              </div>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => handleCopyBrief(outcome.summary)}
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-accent-emerald" aria-hidden="true" />
                  Copied Brief
                </>
              ) : (
                <>
                  <Copy className="size-3.5" aria-hidden="true" />
                  Copy Formatted Brief
                </>
              )}
            </Button>
          </div>
        ) : null}
      </div>
    </Panel>
  );
}
