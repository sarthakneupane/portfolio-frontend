"use client";

import { type FormEvent, useState } from "react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "");

type Status = "idle" | "sending" | "sent" | "error";
type FieldErrors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

const fieldClass =
  "w-full border border-primary-foreground/50 bg-transparent px-4 py-3 text-base text-primary-foreground placeholder:text-primary-foreground/60 focus:border-primary-foreground focus:outline-none";

export function MessageForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [notice, setNotice] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    if (!API_BASE_URL) {
      setStatus("error");
      setNotice(`Messages are unavailable right now. Please email ${email} instead.`);
      return;
    }

    setStatus("sending");
    setErrors({});
    setNotice("");

    try {
      const res = await fetch(`${API_BASE_URL}/messages`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        form.reset();
        setStatus("sent");
        return;
      }

      const body = await res.json().catch(() => ({}));
      if (res.status === 422 && body.errors) {
        const next: FieldErrors = {};
        for (const [key, messages] of Object.entries(body.errors as Record<string, string[]>)) {
          next[key as keyof FieldErrors] = messages[0];
        }
        setErrors(next);
        setNotice("Please fix the highlighted fields.");
      } else if (res.status === 429) {
        setNotice("Too many messages in a short time. Please try again in a minute.");
      } else {
        setNotice(`Something went wrong. Please email ${email} instead.`);
      }
      setStatus("error");
    } catch {
      setStatus("error");
      setNotice(`Could not reach the server. Please email ${email} instead.`);
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="border border-primary-foreground/50 p-8">
        <p className="font-display text-2xl font-extrabold">Message sent.</p>
        <p className="mt-2">Thanks for reaching out — I&apos;ll get back to you soon.</p>
        <button type="button" onClick={() => setStatus("idle")} className="link-arrow mt-6">
          SEND ANOTHER ↗
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2" aria-label="Leave a message">
      <Field label="Name" error={errors.name}>
        <input name="name" required maxLength={100} autoComplete="name" className={fieldClass} placeholder="Your name" />
      </Field>
      <Field label="Email" error={errors.email}>
        <input name="email" type="email" required maxLength={150} autoComplete="email" className={fieldClass} placeholder="you@example.com" />
      </Field>
      <Field label="Subject (optional)" error={errors.subject} className="sm:col-span-2">
        <input name="subject" maxLength={150} className={fieldClass} placeholder="What is this about?" />
      </Field>
      <Field label="Message" error={errors.message} className="sm:col-span-2">
        <textarea name="message" required minLength={10} maxLength={5000} rows={6} className={fieldClass} placeholder="Tell me about your project or idea…" />
      </Field>

      {/* Honeypot: hidden from people and assistive tech; bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="bg-primary-foreground px-8 py-3.5 text-sm font-semibold tracking-[0.12em] text-primary transition-opacity hover:opacity-85 disabled:opacity-60"
        >
          {status === "sending" ? "SENDING…" : "SEND MESSAGE →"}
        </button>
        {notice && (
          <p role="alert" className="text-sm font-medium">
            {notice}
          </p>
        )}
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  className = "",
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={`flex flex-col gap-2 ${className}`}>
      <span className="text-xs font-medium tracking-[0.16em] uppercase">{label}</span>
      {children}
      {error && <span className="text-sm font-medium underline">{error}</span>}
    </label>
  );
}
