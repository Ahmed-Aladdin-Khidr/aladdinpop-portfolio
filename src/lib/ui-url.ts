// /aladdin-ui/v1/* is served `immutable` for a year, so a changed file would never reach
// visitors at the same URL. next.config.ts hashes the vendored files at build time
// (NEXT_PUBLIC_UI_V), so a new aladdin-ui pin changes the URL and browsers/Cloudflare refetch.
const v = process.env.NEXT_PUBLIC_UI_V;

/** URL of a shared UI file; fonts keep their plain URL (the CSS references them). */
export const ui = (file: string) => `/aladdin-ui/v1/${file}${v ? `?v=${v}` : ""}`;
