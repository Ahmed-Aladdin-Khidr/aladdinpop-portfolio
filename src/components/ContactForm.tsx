"use client";
import { useState } from "react";
import { site } from "@/lib/site";

type State = { kind: "idle" | "sending" | "ok" | "err"; msg: string };
type W = Window & { track?: (event: string, params: Record<string, string>) => void; auBurst?: (x: number, y: number, n: number, s: number) => void };

function utm(): Record<string, string> {
  const out: Record<string, string> = {};
  let q = location.search;
  try {
    if (!/utm_/.test(q)) q = sessionStorage.getItem("ap_utm") || "";
  } catch {}
  new URLSearchParams(q).forEach((v, k) => {
    if (/^utm_(source|medium|campaign|content|term)$/.test(k)) out[k] = v.slice(0, 80);
  });
  return out;
}

export function ContactForm({locale="en"}: {locale?:"en"|"ar"}) {
  const ar=locale==="ar";
  const [st, setSt] = useState<State>({ kind: "idle", msg: "" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const body = {
      name: String(f.get("name") || "").trim(),
      email: String(f.get("email") || "").trim(),
      message: String(f.get("message") || "").trim(),
      website: String(f.get("website") || ""),
      site: "portfolio",
      page: location.pathname,
      ...utm(),
    };
    setSt({ kind: "sending", msg: ar?"جارٍ الإرسال…":"Sending…" });
    try {
      const r = await fetch(site.contactEndpoint, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
      const j = (await r.json().catch(() => ({}))) as { ok?: boolean; error?: string; id?: string };
      if (!r.ok || !j.ok) throw new Error(j.error || "Something went wrong. Please try again.");
      const w = window as W;
      // The shared event bridge attaches internal/session flags to gtag events.
      // A CTA click or a rejected request is never a successful enquiry.
      if (j.id) w.track?.("generate_lead", { form: "portfolio_contact", page_path: location.pathname });
      const b = form.querySelector("button")?.getBoundingClientRect();
      if (b && w.auBurst) w.auBurst(b.left + b.width / 2, b.top + b.height / 2, 14, 50);
      form.reset();
      setSt({ kind: "ok", msg: ar?"شكرًا، تم استلام رسالتك. سأرد عبر البريد الإلكتروني.":"Thanks, your message was received. I will reply by e-mail soon." });
    } catch (err) {
      setSt({ kind: "err", msg: ar?"تعذر إرسال الرسالة. حاول مجددًا.":err instanceof Error ? err.message : "Something went wrong. Please try again." });
    }
  }

  return (
    <form className="au-form" onSubmit={onSubmit} noValidate={false}>
      <div className="au-field">
        <label htmlFor="cf-name">{ar?"الاسم":"Name"}</label>
        <input id="cf-name" name="name" autoComplete="name" required maxLength={120} />
      </div>
      <div className="au-field">
        <label htmlFor="cf-email">{ar?"البريد الإلكتروني":"E-mail"}</label>
        <input id="cf-email" name="email" type="email" autoComplete="email" required maxLength={200} />
      </div>
      <div className="au-field">
        <label htmlFor="cf-message">{ar?"الرسالة":"Message"}</label>
        <textarea id="cf-message" name="message" required minLength={5} maxLength={5000} />
      </div>
      <div className="au-hp" aria-hidden="true">
        <label htmlFor="cf-website">{ar?"الموقع":"Website"}</label>
        <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="cf-note">{ar?"تصل الرسالة إلى أحمد، وتُحفظ للرد عليك. لا ترسل بيانات حساسة.":"Your message goes to Ahmed only. It is stored to reply to you, never shared."}</p>
      <button className="au-btn" type="submit" disabled={st.kind === "sending"} data-cta="contact submit">
        {ar?"أرسل الرسالة":"Send the message"}
      </button>
      <p className={`au-status${st.kind === "ok" ? " is-ok" : st.kind === "err" ? " is-err" : ""}`} role="status" aria-live="polite">
        {st.msg}
      </p>
    </form>
  );
}
