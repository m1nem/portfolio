"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { PROJECT_TYPES } from "@/data/services";
import { SITE_HOST, siteConfig } from "@/lib/config";
import { EMAIL_RE } from "@/lib/constants";
import type { Dictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { ProjectType, SubmitStatus } from "@/types";

interface ContactFormProps {
  initialType: ProjectType | "";
  copy: Dictionary["contact"]["form"];
  projectTypeLabels: Record<ProjectType, string>;
}

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const INPUT_BASE =
  "w-full border bg-surface-input px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-subtle transition-colors focus:border-acid/60 focus:outline-none";

export function ContactForm({ initialType, copy, projectTypeLabels }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState<ProjectType | "">(initialType);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) next.name = copy.errors.nameRequired;
    else if (trimmedName.length < 2) next.name = copy.errors.nameShort;
    else if (trimmedName.length > 100) next.name = copy.errors.nameLong;

    if (!trimmedEmail) next.email = copy.errors.emailRequired;
    else if (!EMAIL_RE.test(trimmedEmail)) next.email = copy.errors.emailInvalid;

    if (!trimmedMessage) next.message = copy.errors.messageRequired;
    else if (trimmedMessage.length < 10) next.message = copy.errors.messageShort;
    else if (trimmedMessage.length > 3000) next.message = copy.errors.messageLong;

    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const fieldErrors = validate();
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      setStatus("idle");
      setServerError("");
      return;
    }

    if (!siteConfig.formspreeFormId) {
      setErrors({});
      setStatus("error");
      setServerError(
        `${copy.errors.notConfiguredPrefix}${siteConfig.email}${copy.errors.notConfiguredSuffix}`,
      );
      return;
    }

    setErrors({});
    setServerError("");
    setSubmitting(true);

    try {
      const res = await fetch(`https://formspree.io/f/${siteConfig.formspreeFormId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          projectType: projectType || undefined,
          message: message.trim(),
        }),
      });

      if (!res.ok) {
        setStatus("error");
        setServerError(copy.errors.serverError);
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setProjectType(initialType);
      setMessage("");
    } catch {
      setStatus("error");
      setServerError(copy.errors.networkError);
    } finally {
      setSubmitting(false);
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-start border border-acid/30 bg-surface p-7 shadow-card sm:p-9"
      >
        <span className="grid h-11 w-11 place-items-center border border-acid/30 bg-acid/[0.08] text-acid">
          <CheckCircle2 size={20} strokeWidth={1.9} aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight text-fg">
          {copy.successTitle}
        </h2>
        <p className="mt-2.5 max-w-md text-sm leading-relaxed text-fg-body">
          {copy.successDesc}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-7 inline-flex items-center border border-line/12 bg-tint/[0.02] px-5 py-2.5 text-[13px] font-medium text-fg transition-colors duration-200 hover:border-acid/60 hover:bg-acid/[0.05] hover:text-acid"
        >
          {copy.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <div className="border hairline bg-surface p-6 shadow-card sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b hairline pb-5">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-fg">
            {copy.title}
          </h2>
          <p className="mt-1.5 text-sm text-fg-body">{copy.desc}</p>
        </div>
        <span className="inline-flex border border-acid/25 bg-acid/[0.06] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-acid">
          {copy.badge}
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted"
            >
              {copy.nameLabel}
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder={copy.namePlaceholder}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              className={cn(INPUT_BASE, errors.name ? "border-danger/60" : "border-line/12")}
            />
            {errors.name && (
              <p id="contact-name-error" role="alert" className="mt-1.5 font-mono text-[11px] text-danger-fg">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted"
            >
              {copy.emailLabel}
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              placeholder={copy.emailPlaceholder}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              className={cn(INPUT_BASE, errors.email ? "border-danger/60" : "border-line/12")}
            />
            {errors.email && (
              <p id="contact-email-error" role="alert" className="mt-1.5 font-mono text-[11px] text-danger-fg">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <label
              htmlFor="contact-type"
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted"
            >
              {copy.typeLabel}
            </label>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-fg-subtle">
              {copy.optional}
            </span>
          </div>
          <select
            id="contact-type"
            name="projectType"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value as ProjectType | "")}
            className={cn(INPUT_BASE, "border-line/12")}
          >
            <option value="">{copy.typePlaceholder}</option>
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {projectTypeLabels[type]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted"
          >
            {copy.messageLabel}
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
            }}
            placeholder={copy.messagePlaceholder}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className={cn(
              INPUT_BASE,
              "resize-y",
              errors.message ? "border-danger/60" : "border-line/12",
            )}
          />
          {errors.message && (
            <p id="contact-message-error" role="alert" className="mt-1.5 font-mono text-[11px] text-danger-fg">
              {errors.message}
            </p>
          )}
        </div>

        {status === "error" && serverError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 border border-danger/35 bg-danger/[0.06] px-3.5 py-3 text-xs leading-relaxed text-danger-soft"
          >
            <AlertCircle size={15} className="mt-0.5 shrink-0 text-danger-fg" aria-hidden="true" />
            <span>{serverError}</span>
          </div>
        )}

        <div className="flex flex-col gap-4 border-t hairline pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-subtle">
            {copy.footerNote} · {SITE_HOST}
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 bg-acid-fill px-5 py-3 text-[13px] font-medium text-acid-ink shadow-[inset_0_0_0_1px_var(--acid-btn-ring)] transition-colors duration-200 hover:bg-acidsoft disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? (
              <>
                <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                <span>{copy.sending}</span>
              </>
            ) : (
              <>
                <span>{copy.submit}</span>
                <Send size={14} strokeWidth={2} aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
