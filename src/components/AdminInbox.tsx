"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { TOPICS } from "@/lib/contact";
import { buttonClass } from "./ui";

type Msg = { id: string; created_at: string; name: string; email: string; topic: string; message: string; status: string };
type Tab = "new" | "all" | "archived" | "spam";
type Load = { kind: "idle" } | { kind: "loading" } | { kind: "error" } | { kind: "signed-out" } | { kind: "not-configured" };

const TOKEN_KEY = "admin-token";
const TABS: { id: Tab; label: string }[] = [
  { id: "new", label: "New" },
  { id: "all", label: "All" },
  { id: "archived", label: "Archived" },
  { id: "spam", label: "Spam" },
];
const topicLabel = (v: string) => TOPICS.find((t) => t.value === v)?.label ?? v;
const fmt = (iso: string) => new Date(iso).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });

// Auth today: bearer token kept in sessionStorage. If Cloudflare Access is added later, the browser sends the
// Access cookie and the API accepts its JWT, so no token is needed (the sign-in form simply isn't used).
export function AdminInbox() {
  const [token, setToken] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState<Tab>("new");
  const [rows, setRows] = useState<Msg[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [newCount, setNewCount] = useState(0);
  const [load, setLoad] = useState<Load>({ kind: "idle" });
  const [open, setOpen] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const tokenInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      setToken(sessionStorage.getItem(TOKEN_KEY));
    } catch {}
    setReady(true);
  }, []);

  const api = useCallback(
    (path: string, init: RequestInit = {}) =>
      fetch(path, {
        ...init,
        headers: {
          ...(init.body ? { "Content-Type": "application/json" } : {}),
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      }),
    [token],
  );

  const fetchPage = useCallback(
    async (append: string | null) => {
      setLoad({ kind: "loading" });
      try {
        const q = new URLSearchParams({ status: tab });
        if (append) q.set("cursor", append);
        const res = await api(`/api/admin/messages?${q}`);
        if (res.status === 401 || res.status === 403) return setLoad({ kind: "signed-out" });
        if (res.status === 503) return setLoad({ kind: "not-configured" });
        if (!res.ok) return setLoad({ kind: "error" });
        const data = (await res.json()) as { messages: Msg[]; nextCursor: string | null; counts: Record<string, number> };
        setRows((r) => (append ? [...r, ...data.messages] : data.messages));
        setCursor(data.nextCursor);
        setNewCount(data.counts.new ?? 0);
        setLoad({ kind: "idle" });
      } catch {
        setLoad({ kind: "error" });
      }
    },
    [api, tab],
  );

  useEffect(() => {
    if (ready && token) void fetchPage(null);
  }, [ready, token, tab, fetchPage]);

  async function setStatus(m: Msg, status: string, label: string, keepRow = false) {
    const res = await api(`/api/admin/messages/${m.id}`, { method: "PATCH", body: JSON.stringify({ status }) });
    if (res.status === 401 || res.status === 403) return setLoad({ kind: "signed-out" });
    if (!res.ok) return setNotice(`Couldn't update ${m.id}.`);
    const wasNew = m.status === "new";
    setRows((r) =>
      r.flatMap((x) => {
        if (x.id !== m.id) return [x];
        const keep = keepRow || tab === "all" || tab === status;
        return keep ? [{ ...x, status }] : [];
      }),
    );
    if (wasNew && status !== "new") setNewCount((n) => Math.max(0, n - 1));
    if (label) setNotice(`${m.id} ${label}.`);
  }

  async function remove(m: Msg) {
    if (!window.confirm(`Delete message ${m.id} from ${m.name} forever? This can't be undone.`)) return;
    const res = await api(`/api/admin/messages/${m.id}`, { method: "DELETE" });
    if (res.status === 401 || res.status === 403) return setLoad({ kind: "signed-out" });
    if (!res.ok && res.status !== 404) return setNotice(`Couldn't delete ${m.id}.`);
    setRows((r) => r.filter((x) => x.id !== m.id));
    if (m.status === "new") setNewCount((n) => Math.max(0, n - 1));
    setNotice(`${m.id} deleted.`);
  }

  function toggle(m: Msg) {
    const next = open === m.id ? null : m.id;
    setOpen(next);
    if (next && m.status === "new") void setStatus(m, "read", "", true); // opening marks it read
  }

  function signIn(e: FormEvent) {
    e.preventDefault();
    const v = tokenInput.current?.value.trim() ?? "";
    if (!v) return;
    try {
      sessionStorage.setItem(TOKEN_KEY, v);
    } catch {}
    setToken(v);
    setLoad({ kind: "loading" });
    if (v === token) void fetchPage(null);
  }

  function signOut() {
    try {
      sessionStorage.removeItem(TOKEN_KEY);
    } catch {}
    setToken(null);
    setRows([]);
    setLoad({ kind: "idle" });
  }

  // Probe once while signed out so a fresh deploy (no D1 binding / token yet) says so instead of asking for a token.
  useEffect(() => {
    if (!ready || token) return;
    fetch("/api/admin/messages?status=new")
      .then((r) => r.status === 503 && setLoad({ kind: "not-configured" }))
      .catch(() => {});
  }, [ready, token]);

  if (!ready) return null;

  if (load.kind === "not-configured") {
    return (
      <div role="alert" className="mt-8 max-w-md rounded-lg border border-border bg-surface p-4 text-sm">
        <p className="font-medium">Inbox not configured yet.</p>
        <p className="mt-1 text-muted">
          Add the D1 binding (DB) and the ADMIN_TOKEN secret in Cloudflare Pages, then redeploy.
        </p>
      </div>
    );
  }

  if (!token || load.kind === "signed-out") {
    return (
      <form onSubmit={signIn} className="mt-8 max-w-md space-y-4">
        {load.kind === "signed-out" && (
          <p role="alert" className="rounded-lg border border-danger bg-surface p-4 text-sm">
            Signed out: the token was missing or wrong. Enter the admin token to sign in again.
          </p>
        )}
        <div>
          <label htmlFor="admin-token" className="mb-1.5 block text-sm font-medium">
            Admin token
          </label>
          <input
            ref={tokenInput}
            id="admin-token"
            type="password"
            autoComplete="current-password"
            className="w-full rounded-lg border border-border bg-bg px-3 py-2.5"
          />
          <p className="mt-1.5 text-sm text-muted">Kept in this browser tab only (sessionStorage).</p>
        </div>
        <button type="submit" className={buttonClass.primary}>
          Sign in
        </button>
      </form>
    );
  }

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Messages" className="flex flex-wrap gap-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={tab === t.id}
              onClick={() => {
                setTab(t.id);
                setOpen(null);
              }}
              className={`min-h-11 rounded-lg px-4 text-sm font-medium ${
                tab === t.id ? "bg-accent text-accent-fg" : "text-muted hover:bg-surface-2 hover:text-text"
              }`}
            >
              {t.label}
              {t.id === "new" ? ` (${newCount})` : ""}
            </button>
          ))}
        </div>
        <button type="button" onClick={signOut} className={buttonClass.ghost}>
          Sign out
        </button>
      </div>

      <p role="status" aria-live="polite" className="mt-3 min-h-6 text-sm text-muted">
        {notice}
      </p>

      <div role="tabpanel" aria-busy={load.kind === "loading"}>
        {load.kind === "error" && (
          <div role="alert" className="mt-4 rounded-lg border border-danger bg-surface p-4 text-sm">
            <p>Couldn&apos;t load messages.</p>
            <button type="button" className={`${buttonClass.secondary} mt-3`} onClick={() => fetchPage(null)}>
              Retry
            </button>
          </div>
        )}
        {load.kind === "loading" && rows.length === 0 && <p className="mt-4 text-muted">Loading…</p>}
        {load.kind === "idle" && rows.length === 0 && <p className="mt-4 text-muted">No messages yet.</p>}

        <ul className="mt-2 divide-y divide-border rounded-[14px] border border-border empty:hidden">
          {rows.map((m) => {
            const isOpen = open === m.id;
            return (
              <li key={m.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`msg-${m.id}`}
                  onClick={() => toggle(m)}
                  className={`grid w-full gap-1 px-4 py-3 text-left hover:bg-surface sm:grid-cols-[11rem_10rem_7rem_1fr] sm:gap-4 ${
                    m.status === "new" ? "font-semibold" : ""
                  }`}
                >
                  <span className="text-sm text-muted">{fmt(m.created_at)}</span>
                  <span className="truncate">{m.name}</span>
                  <span className="text-sm text-muted">{topicLabel(m.topic)}</span>
                  <span className="truncate text-sm text-muted">
                    {m.status === "new" && <span className="sr-only">New: </span>}
                    {m.message.slice(0, 80)}
                  </span>
                </button>
                {isOpen && (
                  <div id={`msg-${m.id}`} className="space-y-4 border-t border-border bg-surface px-4 py-4">
                    <p className="font-mono text-xs text-muted">
                      {m.id} · {m.status}
                    </p>
                    <p className="whitespace-pre-wrap break-words">{m.message}</p>
                    <p className="text-sm">
                      <span className="text-muted">From </span>
                      {m.name} &lt;{m.email}&gt;
                    </p>
                    <p className="flex flex-wrap gap-2">
                      <a
                        className={buttonClass.primary}
                        href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: your message (${m.id})`)}`}
                      >
                        Reply
                      </a>
                      {m.status !== "archived" && (
                        <button type="button" className={buttonClass.secondary} onClick={() => setStatus(m, "archived", "archived")}>
                          Archive
                        </button>
                      )}
                      {m.status !== "spam" && (
                        <button type="button" className={buttonClass.secondary} onClick={() => setStatus(m, "spam", "marked as spam")}>
                          Spam
                        </button>
                      )}
                      {(m.status === "archived" || m.status === "spam") && (
                        <button type="button" className={buttonClass.secondary} onClick={() => setStatus(m, "read", "moved back to inbox")}>
                          Move to inbox
                        </button>
                      )}
                      <button
                        type="button"
                        className={`${buttonClass.ghost} text-danger`}
                        onClick={() => remove(m)}
                      >
                        Delete forever
                      </button>
                    </p>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {cursor && (
          <button
            type="button"
            className={`${buttonClass.secondary} mt-4`}
            disabled={load.kind === "loading"}
            onClick={() => fetchPage(cursor)}
          >
            Load more
          </button>
        )}
      </div>
    </div>
  );
}
