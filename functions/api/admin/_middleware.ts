import { verifyAccessJwt } from "../../_lib/access";
import type { Env } from "../../_lib/env";
import { json, safeEqual } from "../../_lib/http";

const NOINDEX = { "X-Robots-Tag": "noindex, nofollow" };

/**
 * Admin auth. Accepts either:
 *  - a valid Cloudflare Access JWT (when ACCESS_TEAM_DOMAIN + ACCESS_AUD are set), or
 *  - `Authorization: Bearer <ADMIN_TOKEN>` while the ADMIN_TOKEN secret exists (fallback; delete it to disable).
 */
export const onRequest: PagesFunction<Env> = async ({ request, env, next }) => {
  const hasAuth = (env.ADMIN_TOKEN && env.ADMIN_TOKEN.length >= 32) || (env.ACCESS_TEAM_DOMAIN && env.ACCESS_AUD);
  if (!env.DB || !hasAuth) return json({ error: "not_configured" }, 503, NOINDEX);

  let allowed = false;

  const jwt = request.headers.get("Cf-Access-Jwt-Assertion");
  if (jwt && env.ACCESS_TEAM_DOMAIN && env.ACCESS_AUD) {
    allowed = await verifyAccessJwt(jwt, env.ACCESS_TEAM_DOMAIN, env.ACCESS_AUD);
  }

  if (!allowed && env.ADMIN_TOKEN && env.ADMIN_TOKEN.length >= 32) {
    const auth = request.headers.get("Authorization") ?? "";
    const m = /^Bearer (.+)$/.exec(auth);
    if (m) allowed = await safeEqual(m[1], env.ADMIN_TOKEN);
  }

  if (!allowed) return json({ error: "unauthorized" }, 401, { ...NOINDEX, "WWW-Authenticate": "Bearer" });

  let res: Response;
  try {
    res = await next();
  } catch (e) {
    // Never leak stack traces / SQL errors (e.g. migrations not applied yet).
    console.error("admin api error", e);
    return json({ error: "server_error" }, 500, NOINDEX);
  }
  const out = new Response(res.body, res);
  out.headers.set("X-Robots-Tag", NOINDEX["X-Robots-Tag"]);
  out.headers.set("Cache-Control", "no-store");
  return out;
};
