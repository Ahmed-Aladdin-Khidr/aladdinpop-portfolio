"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  FIELDS,
  MESSAGE_MAX,
  TOPICS,
  validateContact,
  validateField,
  type ContactErrors,
  type ContactField,
  type ContactInput,
} from "@/lib/contact";
import { site } from "@/lib/site";
import { buttonClass } from "./ui";

const STORE_KEY = "contact-draft";
const TIMEOUT_MS = 10000;
const EMPTY: ContactInput = { name: "", email: "", topic: "", message: "" };

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; ref: string; name?: string }
  | { kind: "rate-limited" }
  | { kind: "failed" }
  | { kind: "unavailable" }
  | { kind: "nojs-error" };

const inputCls =
  "w-full rounded-lg border bg-bg px-3 py-2.5 text-base text-text read-only:opacity-70 aria-[invalid=true]:border-danger border-border hover:border-muted";

function ErrorText({ id, text }: { id: string; text?: string }) {
  if (!text) return null;
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-sm text-danger">
      <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0" fill="currentColor">
        <path d="M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm-.75 4h1.5v5h-1.5V6Zm0 6.5h1.5V14h-1.5v-1.5Z" />
      </svg>
      {text}
    </p>
  );
}

const LinkedIn = () => (
  <a className="font-medium text-accent underline underline-offset-4" href={site.linkedin}>
    LinkedIn
  </a>
);

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [t, setT] = useState("");
  const lastPayload = useRef<Record<string, string> | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  // On mount: render timestamp, restore draft, read the no-JS redirect result.
  useEffect(() => {
    setT(String(Date.now()));
    try {
      const saved = sessionStorage.getItem(STORE_KEY);
      if (saved) setValues({ ...EMPTY, ...JSON.parse(saved) });
    } catch {}
    const q = new URLSearchParams(location.search);
    const sent = q.get("sent");
    if (sent && /^AP-[0-9A-Z]{6}$/.test(sent)) setStatus({ kind: "success", ref: sent });
    else if (q.get("error")) setStatus({ kind: "nojs-error" });
  }, []);

  useEffect(() => {
    if (status.kind === "success") successRef.current?.focus();
  }, [status.kind]);

  function update(field: ContactField, value: string) {
    const next = { ...values, [field]: value };
    setValues(next);
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify(next));
    } catch {}
    // Re-validate live only after the field has shown an error once.
    if (touched[field]) setErrors((e) => ({ ...e, [field]: validateField(field, value) }));
  }

  async function send(payload: Record<string, string>) {
    lastPayload.current = payload;
    setStatus({ kind: "submitting" });
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
        signal: ctrl.signal,
      });
      if (res.status === 200 || res.status === 201) {
        const data = (await res.json()) as { ref: string };
        try {
          sessionStorage.removeItem(STORE_KEY);
        } catch {}
        (window as unknown as { track?: (e: string, p?: object) => void }).track?.("generate_lead", { form: "contact" });
        setStatus({ kind: "success", ref: data.ref, name: payload.name.trim() });
      } else if (res.status === 400) {
        const data = (await res.json().catch(() => ({}))) as { errors?: ContactErrors };
        const errs = data.errors ?? {};
        setErrors(errs);
        setTouched({ name: true, email: true, topic: true, message: true });
        setStatus({ kind: "idle" });
        focusFirst(errs);
      } else if (res.status === 503) {
        setStatus({ kind: "unavailable" });
      } else if (res.status === 429) {
        setStatus({ kind: "rate-limited" });
      } else {
        setStatus({ kind: "failed" });
      }
    } catch {
      setStatus({ kind: "failed" });
    } finally {
      clearTimeout(timer);
    }
  }

  function focusFirst(errs: ContactErrors) {
    const first = FIELDS.find((f) => errs[f]);
    if (first) (formRef.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "submitting") return;
    const errs = validateContact(values);
    setErrors(errs);
    setTouched({ name: true, email: true, topic: true, message: true });
    if (Object.keys(errs).length) {
      focusFirst(errs);
      return;
    }
    const website = (formRef.current?.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
    void send({ ...values, website, t });
  }

  function reset() {
    try {
      sessionStorage.removeItem(STORE_KEY);
    } catch {}
    setValues(EMPTY);
    setErrors({});
    setTouched({});
    setT(String(Date.now()));
    lastPayload.current = null;
    if (location.search) history.replaceState(null, "", location.pathname);
    setStatus({ kind: "idle" });
  }

  const busy = status.kind === "submitting";
  const len = values.message.length;
  const nearLimit = len >= MESSAGE_MAX - 100;

  if (status.kind === "success") {
    return (
      <div className="rounded-[14px] border border-success bg-surface p-6" role="status">
        <h3 ref={successRef} tabIndex={-1} className="text-xl font-semibold outline-none">
          {status.name ? `Thanks, ${status.name}, your message is in.` : "Thanks, your message is in."}
        </h3>
        <p className="mt-2 text-muted">
          Reference: <strong className="font-mono text-text">{status.ref}</strong>. I&apos;ll reply to the email you gave.
        </p>
        <button type="button" className={`${buttonClass.secondary} mt-5`} onClick={reset}>
          Send another message
        </button>
      </div>
    );
  }

  const field = (f: ContactField) => ({
    id: `contact-${f}`,
    name: f,
    "aria-invalid": errors[f] ? true : undefined,
    "aria-describedby": [errors[f] ? `contact-${f}-error` : "", f === "message" ? "contact-message-count" : ""]
      .filter(Boolean)
      .join(" ") || undefined,
  });

  return (
    <form
      ref={formRef}
      noValidate
      action="/api/contact"
      method="post"
      onSubmit={onSubmit}
      aria-busy={busy}
      className="grid gap-5"
    >
      {/* Live region: always in the DOM so screen readers announce text injected later. */}
      <div role="alert" aria-live="assertive" className="empty:hidden">
        {status.kind === "rate-limited" && (
          <p className="rounded-lg border border-danger bg-surface p-4 text-sm">
            Too many messages from this connection. Please try again in an hour, or reach me on <LinkedIn />.
          </p>
        )}
        {status.kind === "unavailable" && (
          <p className="rounded-lg border border-border bg-surface p-4 text-sm">
            The contact form isn&apos;t available right now. Your text is still here; please reach me on <LinkedIn />.
          </p>
        )}
        {status.kind === "failed" && (
          <div className="rounded-lg border border-danger bg-surface p-4 text-sm">
            <p>Something went wrong and your message wasn&apos;t sent. Your text is still here.</p>
            <p className="mt-3 flex flex-wrap items-center gap-4">
              <button
                type="button"
                className={buttonClass.secondary}
                onClick={() => lastPayload.current && send(lastPayload.current)}
              >
                Try again
              </button>
              <span>
                Or reach me on <LinkedIn />.
              </span>
            </p>
          </div>
        )}
        {status.kind === "nojs-error" && (
          <p className="rounded-lg border border-danger bg-surface p-4 text-sm">
            Your message wasn&apos;t sent. Please check the fields and try again, or reach me on <LinkedIn />.
          </p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium">
            Name
          </label>
          <input
            {...field("name")}
            type="text"
            autoComplete="name"
            required
            maxLength={80}
            readOnly={busy}
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            className={inputCls}
          />
          <ErrorText id="contact-name-error" text={errors.name} />
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium">
            Email
          </label>
          <input
            {...field("email")}
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            readOnly={busy}
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            className={inputCls}
          />
          <ErrorText id="contact-email-error" text={errors.email} />
        </div>
      </div>

      <div>
        <label htmlFor="contact-topic" className="mb-1.5 block text-sm font-medium">
          Topic
        </label>
        <select
          {...field("topic")}
          required
          disabled={busy}
          value={values.topic}
          onChange={(e) => update("topic", e.target.value)}
          className={`${inputCls} min-h-11`}
        >
          <option value="">Choose a topic</option>
          {TOPICS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ErrorText id="contact-topic-error" text={errors.topic} />
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium">
          Message
        </label>
        <textarea
          {...field("message")}
          required
          rows={6}
          readOnly={busy}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          className={inputCls}
        />
        <div className="mt-1.5 flex items-start justify-between gap-4">
          <ErrorText id="contact-message-error" text={errors.message} />
          <p
            id="contact-message-count"
            aria-live={nearLimit ? "polite" : "off"}
            className={`ml-auto shrink-0 font-mono text-xs ${len > MESSAGE_MAX ? "text-danger" : "text-muted"}`}
          >
            {len} / {MESSAGE_MAX}
          </p>
        </div>
      </div>

      {/* Honeypot: real people never see or fill it. */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <input type="hidden" name="t" value={t} />

      <div>
        <button type="submit" className={buttonClass.primary} disabled={busy}>
          {busy && <span className="spinner" aria-hidden="true" />}
          {busy ? "Sending…" : "Send message"}
        </button>
        <p className="mt-3 text-sm text-muted">
          Your message is stored only so I can reply, and deleted after 12 months.
        </p>
      </div>
    </form>
  );
}
