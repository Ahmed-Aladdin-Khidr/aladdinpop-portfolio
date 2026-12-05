import { MIN_FILL_MS, validateContact, type ContactInput } from "../../src/lib/contact";
import type { Env } from "../_lib/env";
import { json, newRef, redirect, sha256Hex } from "../_lib/http";

const HOUR = 3600;
const DAY = 86400;
const LIMITS = [
  { suffix: "h", window: HOUR, max: 5 },
  { suffix: "d", window: DAY, max: 20 },
];

type Body = Record<string, string>;

async function readBody(request: Request): Promise<{ body: Body; isForm: boolean } | null> {
  const type = request.headers.get("Content-Type") ?? "";
  try {
    if (type.includes("application/json")) {
      const data = (await request.json()) as Record<string, unknown>;
      const body: Body = {};
      for (const [k, v] of Object.entries(data ?? {})) if (typeof v === "string") body[k] = v;
      return { body, isForm: false };
    }
    if (type.includes("application/x-www-form-urlencoded") || type.includes("multipart/form-data")) {
      const form = await request.formData();
      const body: Body = {};
      for (const [k, v] of form.entries()) if (typeof v === "string") body[k] = v;
      return { body, isForm: true };
    }
  } catch {
    return null;
  }
  return null;
}

/** Counts this request against every window; returns true when any limit is exceeded. */
async function rateLimited(db: D1Database, ipHash: string) {
  const now = Math.floor(Date.now() / 1000);
  const stmts = LIMITS.map((l) =>
    db
      .prepare(
        `INSERT INTO rate_limits (key, count, window_start) VALUES (?1, 1, ?2)
         ON CONFLICT(key) DO UPDATE SET
           count = CASE WHEN ?2 - window_start >= ?3 THEN 1 ELSE count + 1 END,
           window_start = CASE WHEN ?2 - window_start >= ?3 THEN ?2 ELSE window_start END
         RETURNING count`,
      )
      .bind(`${ipHash}:${l.suffix}`, now, l.window),
  );
  const results = await db.batch<{ count: number }>(stmts);
  return results.some((r, i) => (r.results[0]?.count ?? 0) > LIMITS[i].max);
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const url = new URL(request.url);
  const origin = request.headers.get("Origin");
  if (origin !== url.origin) return json({ error: "forbidden" }, 403);

  const parsed = await readBody(request);
  if (!parsed) return json({ error: "bad_request" }, 400);
  const { body, isForm } = parsed;

  const ok = (ref: string, status: number) =>
    isForm ? redirect(`/contact/?sent=${ref}`) : json({ ref }, status);
  const fail = (status: number, data: unknown) => (isForm ? redirect("/contact/?error=1") : json(data, status));

  // Bots: honeypot filled, or submitted faster than a person could. Same success shape, nothing stored.
  // A missing `t` (no-JS form) is allowed; honeypot + rate limit still apply.
  const t = Number(body.t);
  const tooFast = body.t ? !Number.isFinite(t) || Date.now() - t < MIN_FILL_MS : false;
  if ((body.website ?? "") !== "" || tooFast) return ok(newRef(), 200);

  const input: ContactInput = {
    name: (body.name ?? "").trim(),
    email: (body.email ?? "").trim(),
    topic: (body.topic ?? "").trim(),
    message: (body.message ?? "").trim(),
  };
  const errors = validateContact(input);
  if (Object.keys(errors).length) return fail(400, { errors });

  // Before the D1 binding / IP_SALT secret exist (fresh deploy), fail softly: the UI shows a friendly notice.
  if (!env.DB || !env.IP_SALT) {
    console.error("contact form not configured: DB binding or IP_SALT secret missing");
    return fail(503, { error: "not_configured" });
  }

  try {
    const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
    const ipHash = await sha256Hex(ip + env.IP_SALT);
    if (await rateLimited(env.DB, ipHash)) return fail(429, { error: "rate_limited" });

    const insert = (ref: string) =>
      env.DB.prepare(
        "INSERT INTO messages (id, created_at, name, email, topic, message, ip_hash) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)",
      )
        .bind(ref, new Date().toISOString(), input.name, input.email, input.topic, input.message, ipHash)
        .run();

    let ref = newRef();
    try {
      await insert(ref);
    } catch {
      ref = newRef(); // id collision (1 in ~1e9): retry once
      await insert(ref);
    }
    // Enforce the "deleted after 12 months" promise shown under the form (cheap, indexed by created_at order).
    const cutoff = new Date(Date.now() - 365 * DAY * 1000).toISOString();
    await env.DB.batch([
      env.DB.prepare("DELETE FROM messages WHERE created_at < ?1").bind(cutoff),
      env.DB.prepare("DELETE FROM rate_limits WHERE window_start < ?1").bind(Math.floor(Date.now() / 1000) - DAY),
    ]).catch((e) => console.error("retention cleanup failed", e));
    return ok(ref, 201);
  } catch (e) {
    console.error("contact insert failed", e);
    return fail(500, { error: "server_error" });
  }
};

export const onRequest: PagesFunction<Env> = async () =>
  json({ error: "method_not_allowed" }, 405, { Allow: "POST" });
