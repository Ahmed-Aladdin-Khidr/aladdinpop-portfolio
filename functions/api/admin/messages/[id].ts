import type { Env } from "../../../_lib/env";
import { json } from "../../../_lib/http";

const STATUSES = ["new", "read", "archived", "spam"];
const ID_RE = /^AP-[0-9A-Z]{6}$/;

function idOf(params: Record<string, string | string[]>) {
  const id = String(params.id);
  return ID_RE.test(id) ? id : null;
}

// PATCH /api/admin/messages/:id  {status}
export const onRequestPatch: PagesFunction<Env> = async ({ request, env, params }) => {
  const id = idOf(params);
  if (!id) return json({ error: "bad_id" }, 400);
  const body = (await request.json().catch(() => null)) as { status?: string } | null;
  if (!body?.status || !STATUSES.includes(body.status)) return json({ error: "bad_status" }, 400);
  const r = await env.DB.prepare("UPDATE messages SET status = ? WHERE id = ?").bind(body.status, id).run();
  return r.meta.changes ? json({ id, status: body.status }) : json({ error: "not_found" }, 404);
};

// DELETE /api/admin/messages/:id  (hard delete: "Delete forever")
export const onRequestDelete: PagesFunction<Env> = async ({ env, params }) => {
  const id = idOf(params);
  if (!id) return json({ error: "bad_id" }, 400);
  const r = await env.DB.prepare("DELETE FROM messages WHERE id = ?").bind(id).run();
  return r.meta.changes ? new Response(null, { status: 204 }) : json({ error: "not_found" }, 404);
};
