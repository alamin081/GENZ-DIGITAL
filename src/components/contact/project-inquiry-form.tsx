"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui";
import {
  contactServiceOptions,
  type ContactDeliveryConfig,
  type ContactServiceOption,
} from "@/config/contact";
import { cn } from "@/lib/utils";

export interface ProjectInquiryFormProps {
  readonly deliveryConfig: ContactDeliveryConfig;
}

interface FormValues {
  firstName: string;
  lastName: string;
  company: string;
  phone: string;
  email: string;
  services: ContactServiceOption[];
  description: string;
  // Spam honeypot field — must stay empty
  companyWebsite: string;
}

type FieldErrorKey =
  | "firstName"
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
  firstName: "",
  lastName: "",
  company: "",
  phone: "",
  email: "",
  services: [],
  description: "",
  companyWebsite: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d\s().-]{7,25}$/;
const MIN_DWELL_MS = 1800;
const SUBMIT_COOLDOWN_MS = 8000;

function getFullName(values: FormValues): string {
  return [values.firstName.trim(), values.lastName.trim()]
    .filter(Boolean)
    .join(" ");
}

function formatInquiryBrief(values: FormValues): string {
  return [
    "GENZ DIGITAL — Contact Inquiry",
    "------------------------------",
    `Name: ${getFullName(values)}`,
    `Email: ${values.email.trim()}`,
    `Phone: ${values.phone.trim() || "Not specified"}`,
    `Company / Organization: ${values.company.trim() || "Not specified"}`,
    `Type of Inquiry: ${values.services.join(", ")}`,
    "",
    "Message:",
    values.description.trim(),
  ].join("\n");
}

function buildMailtoHref(address: string, values: FormValues): string {
  const primaryService = values.services[0] ?? "Project Inquiry";
  const senderLabel = values.company.trim() || getFullName(values);
  const subject = encodeURIComponent(
    `[GENZ DIGITAL Inquiry] ${primaryService} — ${senderLabel}`,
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

    if (current.firstName.trim().length < 2) {
      nextErrors.firstName = "Please enter your first name.";
    }

    if (!EMAIL_PATTERN.test(current.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    const trimmedPhone = current.phone.trim();
    if (trimmedPhone && !PHONE_PATTERN.test(trimmedPhone)) {
      nextErrors.phone = "Please enter a valid phone number.";
    }

    if (current.services.length === 0) {
      nextErrors.services = "Please select at least one inquiry type.";
    }

    if (current.description.trim().length < 15) {
      nextErrors.description =
        "Please include at least 15 characters describing your inquiry.";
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

    if (values.companyWebsite.trim().length > 0) {
      return;
    }

    const now = Date.now();

    if (now - mountedAtRef.current < MIN_DWELL_MS) {
      setErrors({
        form: "Please take a moment to review your message before submitting.",
      });
      return;
    }

    if (
      lastSubmitAtRef.current > 0 &&
      now - lastSubmitAtRef.current < SUBMIT_COOLDOWN_MS
    ) {
      setErrors({
        form: "Please wait a few seconds before submitting again.",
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
            name: getFullName(values),
            email: values.email.trim(),
            company: values.company.trim(),
            phone: values.phone.trim(),
            services: values.services,
            description: values.description.trim(),
            source: "genz-digital-contact-page",
          }),
        });

        if (!response.ok) {
          setOutcome({
            kind: "delivery-error",
            message: `The form service returned HTTP ${response.status}. Your message was not confirmed as delivered — you can retry or copy it below.`,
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
            "Could not reach the form service. Please retry or copy your formatted message below.",
          summary,
        });
      }
      return;
    }

    if (deliveryConfig.mode === "mailto" && deliveryConfig.mailtoAddress) {
      const mailtoHref = buildMailtoHref(deliveryConfig.mailtoAddress, values);
      setOutcome({ kind: "ready-mailto", mailtoHref, summary });
      return;
    }

    setOutcome({ kind: "validated-draft", summary });
  }

  const submitLabel =
    deliveryConfig.mode === "external-endpoint"
      ? outcome.kind === "submitting"
        ? "Sending..."
        : "Submit"
      : "Submit";

  return (
    <div className="rounded-[24px] bg-white p-6 shadow-[0_28px_68px_-22px_rgba(7,20,48,0.45)] sm:p-8 lg:p-10">
      <div className="mb-7 space-y-1.5">
        <h2
          id="contact-form-heading"
          className="text-2xl font-semibold tracking-tight text-[#0F2547] sm:text-[26px]"
        >
          Tell Us What You Need
        </h2>
        <p className="text-sm text-[#526071]">
          Our team is ready to assist you with every detail, big or small.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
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

        {errors.form ? (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-2xl border border-destructive/35 bg-destructive/8 p-3.5 text-xs text-destructive"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>{errors.form}</span>
          </div>
        ) : null}

        {/* Row 1: First Name & Last Name */}
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <div className="contact-float-group">
              <input
                id="contact-first-name"
                name="firstName"
                type="text"
                autoComplete="given-name"
                required
                maxLength={60}
                placeholder=" "
                value={values.firstName}
                onChange={(event) => {
                  setValues((prev) => ({
                    ...prev,
                    firstName: event.target.value,
                  }));
                  setErrors((prev) => ({ ...prev, firstName: undefined }));
                }}
                aria-invalid={Boolean(errors.firstName)}
                aria-describedby={
                  errors.firstName ? "contact-first-name-error" : undefined
                }
                className="contact-float-input"
              />
              <label htmlFor="contact-first-name" className="contact-float-label">
                First Name *
              </label>
            </div>
            {errors.firstName ? (
              <p
                id="contact-first-name-error"
                role="alert"
                className="mt-1.5 pl-4 text-xs text-destructive"
              >
                {errors.firstName}
              </p>
            ) : null}
          </div>

          <div className="contact-float-group">
            <input
              id="contact-last-name"
              name="lastName"
              type="text"
              autoComplete="family-name"
              maxLength={60}
              placeholder=" "
              value={values.lastName}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, lastName: event.target.value }))
              }
              className="contact-float-input"
            />
            <label htmlFor="contact-last-name" className="contact-float-label">
              Last Name
            </label>
          </div>
        </div>

        {/* Row 2: Company & Phone Number */}
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div className="contact-float-group">
            <input
              id="contact-company"
              name="company"
              type="text"
              autoComplete="organization"
              maxLength={140}
              placeholder=" "
              value={values.company}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, company: event.target.value }))
              }
              className="contact-float-input"
            />
            <label htmlFor="contact-company" className="contact-float-label">
              Company / Organization
            </label>
          </div>

          <div>
            <div className="contact-float-group">
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={40}
                placeholder=" "
                value={values.phone}
                onChange={(event) => {
                  setValues((prev) => ({ ...prev, phone: event.target.value }));
                  setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={
                  errors.phone ? "contact-phone-error" : undefined
                }
                className="contact-float-input"
              />
              <label htmlFor="contact-phone" className="contact-float-label">
                Phone Number
              </label>
            </div>
            {errors.phone ? (
              <p
                id="contact-phone-error"
                role="alert"
                className="mt-1.5 pl-4 text-xs text-destructive"
              >
                {errors.phone}
              </p>
            ) : null}
          </div>
        </div>

        {/* Row 3: Email Address */}
        <div>
          <div className="contact-float-group">
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={160}
              placeholder=" "
              value={values.email}
              onChange={(event) => {
                setValues((prev) => ({ ...prev, email: event.target.value }));
                setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? "contact-email-error" : undefined
              }
              className="contact-float-input"
            />
            <label htmlFor="contact-email" className="contact-float-label">
              Email Address *
            </label>
          </div>
          {errors.email ? (
            <p
              id="contact-email-error"
              role="alert"
              className="mt-1.5 pl-4 text-xs text-destructive"
            >
              {errors.email}
            </p>
          ) : null}
        </div>

        {/* Type of Inquiry — Selective Pill Buttons with Animated Label */}
        <fieldset
          className="space-y-2.5 pt-2"
          aria-describedby={errors.services ? "services-error" : undefined}
        >
          <legend className="text-xs font-medium text-[#526071]">
            Type of Inquiry *
          </legend>

          <div className="flex flex-wrap gap-2">
            {contactServiceOptions.map((option) => {
              const checked = values.services.includes(option);

              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={checked}
                  data-selected={checked ? "true" : "false"}
                  onClick={() => toggleService(option)}
                  className="contact-pill focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="contact-pill-label">{option}</span>
                </button>
              );
            })}
          </div>

          {errors.services ? (
            <p
              id="services-error"
              role="alert"
              className="text-xs text-destructive"
            >
              {errors.services}
            </p>
          ) : null}
        </fieldset>

        {/* Message Textarea with Floating Animated Label */}
        <div className="pt-1">
          <div className="contact-float-group">
            <textarea
              id="contact-description"
              name="description"
              rows={4}
              required
              maxLength={2500}
              placeholder=" "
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
                errors.description ? "contact-description-error" : undefined
              }
              className="contact-float-textarea"
            />
            <label
              htmlFor="contact-description"
              className="contact-float-label contact-float-label-textarea"
            >
              Message *
            </label>
          </div>
          {errors.description ? (
            <p
              id="contact-description-error"
              role="alert"
              className="mt-1.5 pl-4 text-xs text-destructive"
            >
              {errors.description}
            </p>
          ) : null}
        </div>

        {/* Full-Width Pill Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={outcome.kind === "submitting"}
            className="inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-full bg-[#1668B8] px-8 text-sm font-semibold text-white shadow-enterprise-sm transition-enterprise hover:bg-[#0F2547] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitLabel}
          </button>
        </div>
      </form>

      {/* Honest Outcome Feedback Region */}
      <div
        aria-live="polite"
        className={cn(outcome.kind !== "idle" && "mt-5 space-y-4")}
      >
        {outcome.kind === "delivered-external" ? (
          <div className="space-y-3 rounded-2xl border border-status-success/35 bg-status-success-subtle/40 p-4">
            <div className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 size-5 shrink-0 text-status-success"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="text-sm font-semibold text-foreground">
                  Message Sent Successfully
                </p>
                <p className="text-xs leading-relaxed text-foreground/85">
                  Your inquiry has been submitted to GENZ DIGITAL. You can also
                  copy a record of your message below.
                </p>
              </div>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="rounded-full px-5"
              onClick={() => handleCopyBrief(outcome.summary)}
            >
              {copied ? (
                <>
                  <Check
                    className="size-3.5 text-accent-emerald"
                    aria-hidden="true"
                  />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="size-3.5" aria-hidden="true" />
                  Copy Message
                </>
              )}
            </Button>
          </div>
        ) : null}

        {outcome.kind === "ready-mailto" ? (
          <div className="space-y-3.5 rounded-2xl border border-status-info/35 bg-status-info-subtle/60 p-4">
            <div className="flex items-start gap-2.5">
              <Mail
                className="mt-0.5 size-5 shrink-0 text-status-info"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="text-sm font-semibold text-foreground">
                  Email Draft Ready
                </p>
                <p className="text-xs leading-relaxed text-foreground/85">
                  Click below to open your email app with your message
                  pre-filled, or copy the formatted text to send from webmail.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button asChild size="sm" className="rounded-full px-5">
                <a href={outcome.mailtoHref}>
                  <Mail className="size-3.5" aria-hidden="true" />
                  Open Email App
                </a>
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="rounded-full px-5"
                onClick={() => handleCopyBrief(outcome.summary)}
              >
                {copied ? (
                  <>
                    <Check
                      className="size-3.5 text-accent-emerald"
                      aria-hidden="true"
                    />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" aria-hidden="true" />
                    Copy Message
                  </>
                )}
              </Button>
            </div>
          </div>
        ) : null}

        {outcome.kind === "validated-draft" ? (
          <div className="space-y-3.5 rounded-2xl border border-status-warning/40 bg-status-warning-subtle/40 p-4">
            <div className="flex items-start gap-2.5">
              <Info
                className="mt-0.5 size-5 shrink-0 text-status-warning"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="text-sm font-semibold text-foreground">
                  Message Ready to Copy
                </p>
                <p className="text-xs leading-relaxed text-foreground/90">
                  Copy your formatted message below and send it via our direct
                  email or WhatsApp.
                </p>
              </div>
            </div>

            <pre className="max-h-56 overflow-auto rounded-xl border border-border bg-white p-3.5 font-mono text-xs leading-relaxed text-foreground">
              {outcome.summary}
            </pre>

            <Button
              type="button"
              variant="outline"
              size="sm"
              className="rounded-full px-5"
              onClick={() => handleCopyBrief(outcome.summary)}
            >
              {copied ? (
                <>
                  <Check
                    className="size-3.5 text-accent-emerald"
                    aria-hidden="true"
                  />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="size-3.5" aria-hidden="true" />
                  Copy Message
                </>
              )}
            </Button>
          </div>
        ) : null}

        {outcome.kind === "delivery-error" ? (
          <div
            role="alert"
            className="space-y-3 rounded-2xl border border-destructive/40 bg-destructive/10 p-4"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle
                className="mt-0.5 size-5 shrink-0 text-destructive"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="text-sm font-semibold text-foreground">
                  Could Not Send Message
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
              className="rounded-full px-5"
              onClick={() => handleCopyBrief(outcome.summary)}
            >
              {copied ? (
                <>
                  <Check
                    className="size-3.5 text-accent-emerald"
                    aria-hidden="true"
                  />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="size-3.5" aria-hidden="true" />
                  Copy Message
                </>
              )}
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
