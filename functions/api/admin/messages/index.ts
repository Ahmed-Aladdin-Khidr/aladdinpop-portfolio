import type { Env } from "../../../_lib/env";
import { json } from "../../../_lib/http";

const PAGE = 50;
const STATUSES = ["new", "read", "archived", "spam"];

export type MessageRow = {
  id: string;
  created_at: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  status: string;
};

// GET /api/admin/messages?status=new|read|archived|spam|all&cursor=<created_at>|<id>
export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const q = new URL(request.url).searchParams;
  const status = q.get("status") ?? "all";
  if (status !== "all" && !STATUSES.includes(status)) return json({ error: "bad_status" }, 400);

  const where: string[] = [];
  const args: unknown[] = [];
  if (status !== "all") {
    where.push("status = ?");
    args.push(status);
  }
  const cursor = q.get("cursor");
  if (cursor) {
    const i = cursor.lastIndexOf("|");
    if (i < 0) return json({ error: "bad_cursor" }, 400);
    where.push("(created_at < ? OR (created_at = ? AND id < ?))");
    const [at, id] = [cursor.slice(0, i), cursor.slice(i + 1)];
    args.push(at, at, id);
  }

  const sql = `SELECT id, created_at, name, email, topic, message, status FROM messages
    ${where.length ? "WHERE " + where.join(" AND ") : ""}
    ORDER BY created_at DESC, id DESC LIMIT ${PAGE + 1}`;
  const [{ results }, counts] = await Promise.all([
    env.DB.prepare(sql).bind(...args).all<MessageRow>(),
    env.DB.prepare("SELECT status, COUNT(*) AS n FROM messages GROUP BY status").all<{ status: string; n: number }>(),
  ]);

  const rows = results.slice(0, PAGE);
  const last = rows[rows.length - 1];
  const nextCursor = results.length > PAGE && last ? `${last.created_at}|${last.id}` : null;
  const byStatus = Object.fromEntries(STATUSES.map((s) => [s, 0]));
  for (const c of counts.results) byStatus[c.status] = c.n;

  return json({ messages: rows, nextCursor, counts: byStatus });
};
