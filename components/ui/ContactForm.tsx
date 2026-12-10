/*
 * Form styling adapted from Uiverse.io by mi-series - https://uiverse.io/mi-series/spotty-goose-56
 * MIT License, Copyright (c) mi-series (Md Mainul Islam Satabddo)
 *
 * Kept: thick dark outline, hard offset shadows, inputs/button that press down on focus.
 * Changed: palette (logo navy/cyan/white), a textarea, and real validation + submit logic.
 */
"use client";

import { formEndpoint } from "@/lib/site";
import { useId, useState, type FormEvent } from "react";

interface Props { email: string }
type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Status = { kind: "idle" } | { kind: "sending" } | { kind: "ok"; text: string } | { kind: "error"; text: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: { name: string; email: string; message: string }): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.message.trim().length < 10) e.message = "Your message should be at least 10 characters.";
  if (v.message.length > 3000) e.message = "Please keep your message under 3000 characters.";
  return e;
}

/**
 * Honest by design:
 *  - If NEXT_PUBLIC_FORM_ENDPOINT is configured, it POSTs there and only reports success on a 2xx.
 *  - Otherwise it opens a pre-filled email draft and says so — it never claims a message was sent.
 */
export function ContactForm({ email }: Props) {
  const uid = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const values = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      message: String(fd.get("message") ?? ""),
    };
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setStatus({ kind: "error", text: "Please fix the highlighted fields." });
      form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }

    if (formEndpoint) {
      setStatus({ kind: "sending" });
      try {
        const res = await fetch(formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        setStatus({ kind: "ok", text: "Thanks — your message has been sent." });
      } catch {
        setStatus({ kind: "error", text: `Something went wrong sending your message. Please email ${email} directly.` });
      }
      return;
    }

    const subject = encodeURIComponent(`Hello from ${values.name.trim()}`);
    const body = encodeURIComponent(`${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setStatus({
      kind: "ok",
      text: "Your email app should now open with this message drafted. It hasn't been sent yet — press send there to deliver it.",
    });
  }

  // Uiverse "form_group / form_style / btn" look: 2px outline + hard offset shadow; presses down on focus.
  const field =
    "w-full rounded border-2 border-brand-navy bg-white px-2.5 py-3 text-[15px] text-brand-navy shadow-[3px_4px_0_1px_#3ef7e9] outline-none transition-[transform,box-shadow] duration-150 placeholder:text-[#587681] focus:translate-y-1 focus:shadow-[1px_2px_0_0_#3ef7e9] aria-[invalid=true]:border-[#b3261e]";
  const label = "mb-1.5 mt-1 block text-left font-semibold text-brand-navy";
  const err = "mt-1.5 text-left text-sm font-medium text-[#b3261e]";

  return (
    <div className="theme-light rounded-[20px] border-2 border-brand-navy bg-white p-6 text-center shadow-[3px_4px_0_1px_#012d3b] sm:p-8">
      <p className="mb-5 font-display text-xl font-black tracking-tight text-brand-navy">SEND A MESSAGE</p>
      <form onSubmit={onSubmit} noValidate aria-label="Contact form" className="space-y-4">
        <div className="mb-5">
          <label htmlFor={`${uid}-name`} className={label}>Name</label>
          <input id={`${uid}-name`} name="name" type="text" autoComplete="name" maxLength={120} required className={field}
            aria-invalid={!!errors.name} aria-describedby={errors.name ? `${uid}-name-e` : undefined} placeholder="Enter your full name" />
          {errors.name && <p id={`${uid}-name-e`} className={err}>{errors.name}</p>}
        </div>
        <div className="mb-5">
          <label htmlFor={`${uid}-email`} className={label}>Email</label>
          <input id={`${uid}-email`} name="email" type="email" autoComplete="email" maxLength={200} required className={field}
            aria-invalid={!!errors.email} aria-describedby={errors.email ? `${uid}-email-e` : undefined} placeholder="Enter your email" />
          {errors.email && <p id={`${uid}-email-e`} className={err}>{errors.email}</p>}
        </div>
        <div className="mb-2">
          <label htmlFor={`${uid}-message`} className={label}>Message</label>
          <textarea id={`${uid}-message`} name="message" rows={5} maxLength={3000} required className={`${field} resize-y`}
            aria-invalid={!!errors.message} aria-describedby={errors.message ? `${uid}-message-e` : undefined}
            placeholder="Tell us about the session or workshop you have in mind…" />
          {errors.message && <p id={`${uid}-message-e`} className={err}>{errors.message}</p>}
        </div>
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="mt-4 w-full rounded-[10px] border-2 border-brand-navy bg-brand-cyan px-4 py-4 text-[15px] font-extrabold text-brand-navy shadow-[3px_3px_0_0_#012d3b] transition-[transform,box-shadow,opacity] duration-150 hover:opacity-90 focus:translate-y-1 focus:shadow-[1px_2px_0_0_#012d3b] active:translate-y-1 active:shadow-[1px_2px_0_0_#012d3b] disabled:opacity-60"
        >
          {status.kind === "sending" ? "SENDING…" : formEndpoint ? "SEND MESSAGE" : "DRAFT EMAIL"}
        </button>
        <p role="status" aria-live="polite" className={`text-sm font-medium ${status.kind === "error" ? "text-[#b3261e]" : "text-[#3c5c67]"}`}>
          {status.kind === "ok" || status.kind === "error" ? status.text : ""}
        </p>
      </form>
    </div>
  );
}
