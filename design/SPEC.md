# aladdinpop.com — Design, UX & SEO Spec (v2, reviewed 5 Dec 2026)

Scope: spec only. Current site = one page (`src/app/page.tsx`): name, title, intro, GitHub/LinkedIn links, 5 project cards (text only), footer. No contact, no images, OG card is `summary` with no image, sitemap has 1 URL, body font falls back to Arial (Geist vars referenced but never loaded).

## Decisions (owner, 5 Dec 2026)
1. No email address anywhere on the site. Contact = form only, plus GitHub and LinkedIn links. No `mailto:` fallbacks in public UI.
2. Admin auth: Cloudflare Access (one-time PIN to ahmed3laa3132@gmail.com). `ADMIN_TOKEN` bearer fallback only until Access is set up; remove it once Access works.
3. No city/country in footer, About or JSON-LD.
4. Headline everywhere (H1 lead, `<title>`, OG, `jobTitle`, README): **"WordPress & Full-Stack Developer"**.
5. Email notification on new message: later phase, out of scope now.
6. Project grid: 4 projects only — Speed & Security Toolkit (featured), Bright Smile + Bookwell, Flash Sale Checkout API, DentMaster. Social Network and Job Board dropped from the site (repos stay on GitHub).
7. Hard rules stay: no job-seeking wording, no employer/client names, never call him a designer.

## 0. Guardrails (non-negotiable)
- No job-seeking language anywhere: no "open to work", "hire me", "available", "looking for opportunities", no CV download CTA. Contact copy is neutral ("Say hello").
- Never describe Ahmed as a designer. Wording: "builds and ships", "implements designs", "front-end QA".
- No employer name, client names, client URLs or internal details. Experience is described generically ("client WordPress sites").
- Facts only from repo + cv-master + about-rewrite (e.g. "3+ years", Lighthouse numbers).

## 1. Information architecture
| Route | Purpose | Notes |
|---|---|---|
| `/` | Home: hero, featured projects, skills, about teaser, contact | single scroll, anchor nav |
| `/projects/[slug]/` | Case study per project | generated from `projects.ts` (`generateStaticParams`) |
| `/contact/` | Standalone contact page (same form) | target of no-JS redirect (`?sent=REF` / `?error=1`) |
| `/admin/` | Message inbox (static shell, data from protected API) | `noindex`, excluded from sitemap |
| `/404` | Friendly not-found | links home |

Nav (sticky, 64px, solid `--bg` with bottom border; no backdrop blur, it costs paint on low-end phones): `Ahmed Aladdin` (home) · Projects · About · Contact · theme toggle.
Mobile (<640px): no menu sheet; show the 3 anchor links inline in a horizontally scrollable row (3 short links fit at 360px). Avoids a focus-trap component for a one-page site.

## 2. Wireframes

### 2.1 Hero
```
┌──────────────────────────────────────────────────────────┐
│ eyebrow: WordPress · PHP · React · Cloudflare            │
│ H1  Ahmed Aladdin                                        │
│ lead (p, large): WordPress & Full-Stack Developer        │
│ p   3+ years building fast, secure WordPress sites:      │
│     custom plugins and block themes, WooCommerce,        │
│     React/Next.js, Laravel APIs, Cloudflare and CI/CD.   │
│ [View projects ▸] (primary)   [Say hello] (secondary)    │
│ GitHub · LinkedIn  (icon+text links)                     │
└──────────────────────────────────────────────────────────┘
```
Desktop: left-aligned text column max 680px; no hero image (LCP = H1 text). Plain background. Lead is a `<p>`, not a heading (one H1, no fake H2).
Proof strip removed: "20+ projects shipped" is not verifiable on the site and "every project live on its own subdomain" is false (Flash Sale, DentMaster have no live URL). The featured card carries the proof instead.

### 2.2 Featured project (Speed & Security Toolkit)
```
┌────────────── card, full width, 2 cols on ≥1024 ──────────────┐
│ [screenshot 16:10, bloom.aladdinpop.com]  │ badge: WordPress plugin │
│                                            │ H3 Speed & Security     │
│                                            │    Toolkit              │
│                                            │ blurb (below)           │
│                                            │ result row (below)      │
│                                            │ chips (below)           │
│                                            │ [Live demo ↗] [Code ↗]  │
└────────────────────────────────────────────────────────────────┘
```
Copy (from the wp-speed-security README; numbers are measured, keep them honest):
- **Badge:** WordPress plugin
- **Blurb:** "Speed and hardening for WordPress as a real admin product: live Speed and Security scores, one-click recommended setup, a hardening checklist with fixes, and a log of blocked attacks."
- **Result row** (2 small stats, mono): `Security headers 0 → 5` · `Lighthouse 97 → 98`. Caption under them, muted: "Measured on the demo site. The speed gain is small because the site was already fast; the security change is the big one."
- **Chips:** PHP · WordPress · Security headers · GitHub Actions · Docker
- **Links:** Live demo ↗ `https://bloom.aladdinpop.com` · Code ↗ `https://github.com/Ahmed-Aladdin-Khidr/wp-speed-security`
- Demo note (small, muted, under links): "Demo shop: Bloom & Root, a fictional plant studio."
- `projects.ts` entry: `{ slug: "speed-security-toolkit", name: "Speed & Security Toolkit", featured: true, ... }`. Note: the README still says the demo is on `aladdin-wp.freedev.app`; update the README to bloom.aladdinpop.com (separate repo, Ahmed's call).

### 2.3 Project grid (3 cards under the featured one)
3 cols ≥1024, 1 col below (3 cards in 2 cols leaves an orphan). Card = screenshot (16:10, `loading="lazy"`, real capture of live site; for repos without a live URL use a generated "code card": project name + stack on a tinted panel, no fake UI) → type badge → H3 → blurb (max 3 lines) → chips (max 5) → links row (`Live demo ↗`, `Code ↗`, `Case study →`). Whole card NOT a single link (multiple links inside); title links to case study.
Order: Bright Smile + Bookwell, Flash Sale Checkout API, DentMaster. Why these: Bookwell is the second live WordPress proof (theme + plugin + tests); Flash Sale shows back-end depth (concurrency, idempotency); DentMaster shows a shipped desktop product. Social Network and Job Board are generic tutorial-shaped CRUD apps and dilute the WordPress focus.
Filter chips: cut (pointless for 4 items, adds client JS).
Card links: the "Case study →" link appears only if that project has a case study page (v1: Speed & Security Toolkit and Bookwell only; see §2.8).

### 2.4 Skills (compact, not a logo wall)
4 grouped lists: WordPress (custom plugins, block themes, Gutenberg, WooCommerce, ACF, WPML) · Front-end (React, Next.js, TypeScript, accessibility, Core Web Vitals) · Back-end & data (PHP, Laravel, Node.js, MySQL, Redis, REST) · Delivery (Cloudflare Workers, Docker, GitHub Actions CI/CD, Linux, Lighthouse gates). Text lists, no skill bars/percentages.

### 2.5 About
2–3 short paragraphs adapted from `profile/2026-12-03-about-rewrite.md`, scrubbed of employer/client names and any availability phrasing. "How I work" 3 bullets: performance from day one, simple solutions, AI tools with human review.

### 2.6 Contact (see §5)
H2 "Say hello" · lead "Questions about a project, a collaboration idea, or something you saw here — send a note." · form · side note: "Or find me on GitHub and LinkedIn." with both links. No email address (Decision 1).

### 2.7 Footer
© year Ahmed Aladdin · "Built with Next.js, deployed on Cloudflare Pages" · Source link to portfolio repo. No location (Decision 3). No back-to-top (page is short; Home key / wordmark do it).

### 2.8 Case study page `/projects/[slug]/` (v1: only Speed & Security Toolkit and Bookwell)
Only projects with a `caseStudy` field in `projects.ts` get a page; others have no "Case study" link. Thin pages hurt SEO more than no page.
Breadcrumb (Home / Projects / Name) → H1 → one-line summary → meta row (Role: "Built end to end", Stack, Year, Links) → hero screenshot → sections: Problem · What I built · Technical decisions (3–5 bullets) · Results (only measured numbers, e.g. Lighthouse) · Links. No prev/next nav (2 pages).

## 3. Design tokens (CSS variables in `globals.css`, exposed via Tailwind 4 `@theme`)
Theme: light + dark, follow `prefers-color-scheme`, manual toggle stored in `localStorage`, set by inline head script before paint (no flash). `color-scheme` set on `<html>`.

| Token | Light | Dark |
|---|---|---|
| `--bg` | #ffffff | #0b0d12 |
| `--surface` | #f6f7f9 | #12151c |
| `--surface-2` | #eef0f4 | #1a1e27 |
| `--border` | #e3e6eb | #262b36 |
| `--text` | #0f172a | #e7eaf0 |
| `--text-muted` | #475569 (7.4:1) | #a3adbd (8:1) |
| `--accent` | #4f46e5 indigo-600 (6.3:1 on white) | #818cf8 (7:1 on bg) |
| `--accent-fg` | #ffffff | #0b0d12 |
| `--success` | #15803d | #4ade80 |
| `--danger` | #b91c1c | #f87171 |
| `--focus` | #4f46e5 | #a5b4fc |
All text pairs ≥ 4.5:1 (body) / 3:1 (large, UI borders). Verify with axe in CI.

Typography: `next/font/google` Inter (variable, `display: swap`, subsets latin) for everything. Chips and stats use the system mono stack (`ui-monospace, SFMono-Regular, Menlo, monospace`): no second web font. Remove the Arial override and the unused Geist vars.
Scale (rem): 0.75 / 0.875 / 1 / 1.125 / 1.25 / 1.5 / 2 / 2.75 (H1 clamp(2.25rem, 5vw, 3.25rem)). Line-height 1.6 body, 1.15 headings, letter-spacing -0.02em on H1/H2.
Spacing: 4px base (Tailwind default); section padding 96px desktop / 64px mobile; container max 1120px, text max 68ch.
Radius: 8 (inputs, chips) / 14 (cards) / 999 (pills). Shadow: none at rest (1px `--border` only); hover = border becomes `--accent`. No lift animation (cards are not single links, so lifting the whole card implies one click target).
Motion: 150ms ease-out color/border transitions only. `@media (prefers-reduced-motion: reduce)` disables transforms, smooth scroll and animations.

## 4. Components
| Component | Spec |
|---|---|
| `SiteHeader` | sticky, skip link "Skip to content" first focusable, active section `aria-current` |
| `ThemeToggle` | button, fixed `aria-label="Dark theme"` + `aria-pressed` (state in one place, not a changing label), sun/moon SVG |
| `Button` | variants primary/secondary/ghost; 44px min height; disabled + loading (spinner + text kept) |
| `ProjectCard` / `FeaturedProject` | as §2.2–2.3; image `alt="Screenshot of <name> home page"` |
| `Chip` | mono 12px, `--surface-2` bg, not interactive |
| `ExternalLink` | same tab (no `target=_blank`), ↗ icon `aria-hidden` |
| `Field` (Input/Select/Textarea) | label above, hint below, error below with icon, `aria-invalid`, `aria-describedby` |
| `Alert` | success / error variants; the live region container is in the DOM from first render (empty), text injected later, otherwise screen readers miss it |
| `Section` | `<section aria-labelledby>` + H2 |

## 5. Contact flow

### 5.1 Fields
| Field | Type | Rules | Error copy |
|---|---|---|---|
| Name | text, autocomplete=name | required, 2–80 chars | "Please enter your name." |
| Email | email, autocomplete=email | required, valid format, ≤254 | "Please enter a valid email, like name@example.com." |
| Topic | select | required: Project · Collaboration · Question · Other | "Please choose a topic." |
| Message | textarea, counter "0 / 2000" (counter text `aria-live="polite"` only within last 100 chars) | required, 20–2000 chars | under 20: "Please write at least 20 characters." over 2000: "Please keep it under 2000 characters." |
| `website` | honeypot, visually hidden, `tabindex=-1`, `autocomplete=off`, `aria-hidden` | must be empty | (silent) |
| `t` | hidden, render timestamp | submit ≥3s after render | (silent accept, not stored) |
Consent line under button (no checkbox): "Your message is stored only so I can reply, and deleted after 12 months." (Retention made real: admin "Delete forever" + checklist item to purge rows >12 months, manual for now.)

### 5.2 States
1. **Idle** — button "Send message".
2. **Validating** — on submit all fields; after a field has shown an error, re-validate it on input so the error clears as soon as it is fixed (no errors on first blur while typing). First invalid field gets focus. Use `novalidate` on the form and own messages (native bubbles are inconsistent and not translatable).
3. **Submitting** — button disabled, spinner, label "Sending…", fields `readonly`, `aria-busy` on form.
4. **Success** — form replaced by panel, focus moved to its heading (`tabindex=-1`): "Thanks, {name}, your message is in." / "Reference: **AP-7K3Q9X**. I'll reply to the email you gave." / button "Send another message" (resets, clears sessionStorage). No reply-time promise.
5. **Validation error from server (400)** — map `errors{field}` to inline errors.
6. **Rate limited (429)** — alert: "Too many messages from this connection. Please try again in an hour, or reach me on LinkedIn." (LinkedIn link.)
7. **Network/server error (5xx/timeout 10s)** — alert `role="alert"`: "Something went wrong and your message wasn't sent. Your text is still here." + [Try again] (re-submits same payload) + LinkedIn link. Form values preserved (also persisted to `sessionStorage` until success). Do not send the same `t` twice: Try again keeps the original `t` (it only gets older, so the 3s check still passes).
8. **No JS** — form `action="/api/contact" method="post"`; Function returns 303 to `/contact/?sent=REF` or `?error=1` (validation and 429 also map to `?error=1`). `/contact/` shows the matching message via a tiny client script reading the query; without JS the user still lands on the contact page. Keep it minimal: the goal is no lost message, not polished no-JS copy.
9. **Honeypot/too-fast** — server returns the normal success shape with a random ref; UI identical to 4.

## 6. Messages backend (free, no card)
Choice: **Cloudflare Pages Functions** in the same project (`functions/api/*.ts`) + **D1**. Verified against Cloudflare docs (5 Dec 2026): Functions share the Workers Free quota of 100,000 requests/day (static asset requests are free and don't count; over the limit returns error 1027, resets 00:00 UTC). D1 Free: 5M rows read/day, 100k rows written/day, 500 MB per database, 5 GB per account, 10 databases; queries fail once the daily limit is exceeded. Far above a portfolio's needs. Works alongside static export because Pages serves `out/` and `functions/` together. Prerequisite to check: the site must deploy via Pages (Git integration or `wrangler pages deploy out`), not a plain Workers static-assets project; if it is a Worker, put the same handlers in the Worker instead. KV rejected (no querying/listing order); D1 gives sorting and status.

Schema (`migrations/0001_messages.sql`):
```sql
CREATE TABLE messages (
  id TEXT PRIMARY KEY,            -- AP-XXXXXX (Crockford base32, 6 chars)
  created_at TEXT NOT NULL,       -- ISO UTC
  name TEXT NOT NULL, email TEXT NOT NULL,
  topic TEXT NOT NULL CHECK (topic IN ('project','collaboration','question','other')),
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','read','archived','spam')),
  ip_hash TEXT
);
CREATE INDEX idx_messages_created ON messages(created_at DESC);
CREATE INDEX idx_messages_status ON messages(status, created_at DESC);
CREATE TABLE rate_limits (key TEXT PRIMARY KEY, count INTEGER NOT NULL, window_start INTEGER NOT NULL);
-- country and user_agent dropped: not needed to reply, data minimisation.
```

Endpoints:
| Method/Path | Auth | Behaviour |
|---|---|---|
| `POST /api/contact` | public | JSON or form-encoded; same-origin `Origin` check; validate (same rules as client); honeypot filled or `t` < 3s → return fake 200 with ref, store nothing; rate limit 5/hour and 20/day per `sha256(ip+SALT)`; insert; return `201 {ref}` |
| `GET /api/admin/messages?status=&cursor=` | admin | list, 50/page, keyset by `created_at` |
| `PATCH /api/admin/messages/:id` | admin | `{status}` |
| `DELETE /api/admin/messages/:id` | admin | hard delete (UI: "Delete forever" with confirm dialog). Archiving is `PATCH {status:"archived"}`; one verb per action. |

Turnstile: optional phase 2 (free, no card, but adds a third-party script and needs a site key Ahmed creates). Start with honeypot + time check + rate limit; add Turnstile if spam appears.

Notifications: out of scope now (Decision 5). Admin page shows a "new" count. Later phase: Cloudflare Email Routing `send_email` binding to his verified personal address.
All API responses: `Cache-Control: no-store`; admin responses also `X-Robots-Tag: noindex`.

### 6.1 Admin view `/admin/`
Auth (Decision 2): **Cloudflare Access** (Zero Trust Free plan, $0 for up to 50 users; one-time PIN is a built-in login method). **Correction:** Cloudflare's setup docs say choosing the Zero Trust Free plan still asks for payment details (not charged). That may conflict with Ahmed's no-card rule, so `ADMIN_TOKEN` may end up being the only auth for now. Access app protects `/admin*` and `/api/admin/*` with one-time PIN to his personal email. Functions additionally verify the `Cf-Access-Jwt-Assertion` header (team domain + AUD as env vars) — defence in depth. Fallback until Access exists: `ADMIN_TOKEN` secret (≥32 random chars), sent as `Authorization: Bearer` from a token field on `/admin/` stored in `sessionStorage`, constant-time compare, 401 on mismatch. Functions accept a valid Access JWT OR the token while `ADMIN_TOKEN` is set; deleting the secret disables the fallback.
UI (keep it a plain list, he is the only user): tabs New (count) / All / Archived / Spam → list of rows (Date · Name · Topic · first 80 chars; bold when `new`). On mobile the row is stacked, not a wide table. Clicking a row expands it inline (`<details>`-style, no drawer): full message, email, `mailto:` Reply (subject "Re: your message (AP-…)"; private admin view, so mailto here is fine), buttons Archive / Spam / Delete forever. Opening a row marks it read. Empty state: "No messages yet." Error state: "Couldn't load messages" + Retry; 401/403 → "Signed out" + sign-in hint. `<meta name="robots" content="noindex,nofollow">`, not in sitemap, `Disallow: /admin` in robots.

### 6.2 Who does what
| Ahmed clicks (dashboard/CLI, own account) | Code does |
|---|---|
| `wrangler d1 create aladdinpop-messages` (or dashboard) and paste the database ID | `wrangler.toml` with `[[d1_databases]] binding="DB"` + migrations |
| Bind D1 to the Pages project (Settings → Bindings) for prod + preview | Functions, validation, rate limiting, admin API & UI |
| Set secrets `IP_SALT` and `ADMIN_TOKEN` (`wrangler pages secret put`) | `wrangler d1 migrations apply` script in README |
| Create Zero Trust Access app for `aladdinpop.com/admin*` + `/api/admin/*`, policy = his email; copy AUD tag into env `ACCESS_AUD`, `ACCESS_TEAM_DOMAIN` | JWT verification |
| Decide whether to enter payment details for the Zero Trust Free plan (not charged); if no, skip Access | Token fallback stays |
Note: CI `npm run build` stays static; Functions are type-checked with `tsc` in CI; local test via `wrangler pages dev out --d1=DB`.

## 7. SEO
Use Next `metadata` per route + `title.template: "%s · Ahmed Aladdin"`.

| Route | Title | Description (≤155) | Canonical | Index |
|---|---|---|---|---|
| `/` | Ahmed Aladdin — WordPress & Full-Stack Developer (use `title.absolute`) | WordPress & full-stack developer building fast, secure WordPress plugins, block themes and web apps with PHP, React, Next.js, Laravel and Cloudflare. | `/` | yes |
| `/projects/speed-security-toolkit/` | Speed & Security Toolkit — WordPress plugin | WordPress plugin for speed and hardening: live scores, one-click setup, security headers and a log of blocked attacks. | self | yes |
| `/projects/bookwell/` | Bright Smile + Bookwell — WordPress booking plugin & block theme | Custom block theme and appointment booking plugin with REST API and HTML emails; Lighthouse 100 accessibility and SEO. | self | yes |
| `/contact/` | Contact | Send a question or collaboration note to Ahmed Aladdin. | self | yes |
| `/admin/` | Inbox | — | — | noindex (meta + `X-Robots-Tag` in `_headers`) |

- **OG/Twitter**: `summary_large_image`; images 1200×627 JPG committed as real files in `public/og/*.jpg` (served as image/jpeg; extensionless `opengraph-image` routes were dropped in review because Pages would serve them without a reliable image content type) — home: name + "WordPress & Full-Stack Developer" + `aladdinpop.com` on flat dark `--bg` with indigo accent bar; per case study: project name + type badge. Fonts for ImageResponse loaded from a local file (build has no network guarantee). `alt` set via `export const alt`.
- **JSON-LD** (inline `<script type="application/ld+json">`):
  - Home: `WebSite` (name, url) + `Person` (`@id` `https://aladdinpop.com/#person`, name, jobTitle "WordPress & Full-Stack Developer", url, sameAs [GitHub, LinkedIn], knowsAbout [WordPress, PHP, React, Next.js, Laravel, Cloudflare]). No `address`, no `email`, no `worksFor`.
  - Project pages: `SoftwareSourceCode` (name, description, codeRepository, programmingLanguage, author → Person @id, plus `url` of the live demo) and `BreadcrumbList`. No extra WebApplication node (no rich result for it; one node is enough).
- `sitemap.ts` (`export const dynamic = "force-static"`): home, contact, each case-study page, `lastModified` build date. `robots.ts`: allow all, `disallow: ["/api/"]`. Do NOT disallow `/admin`: a disallowed URL can't be crawled, so its `noindex` is never seen; rely on noindex + auth.
- `trailingSlash: true` in next.config (dev server already 308-redirects `/contact` → `/contact/`); canonicals use trailing slash. Fix current home canonical `https://aladdinpop.com` → `https://aladdinpop.com/` via `metadataBase` + `alternates.canonical: "/"`.
- Headings: exactly one H1 per page; H2 per section; H3 per card. No skipped levels.
- Alt text: real description for screenshots; decorative icons `aria-hidden`.
- Add `public/` with `favicon.svg`, `apple-touch-icon.png`, `manifest.webmanifest` (name, theme colors), `/_headers` (cache immutable for `/_next/static/*`, security headers: CSP, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, HSTS). CSP starts as `Content-Security-Policy-Report-Only` for one deploy (Next inline scripts + theme script need hashes or `'unsafe-inline'`), then enforce. Skip `manifest.webmanifest` (not an app; no value).

## 8. Performance budget (Lighthouse mobile ≥95 all four; raise CI SEO assert from 90 to 95)
- JS ≤ 110 KB gzip on home (Next 15 + React 19 runtime alone is ~100 KB; measure the current baseline first and treat "no more than baseline + 10 KB" as the real rule). Client components: contact form, theme toggle only.
- LCP ≤ 1.8s (text H1), CLS ≤ 0.02 (fixed aspect-ratio images), TBT ≤ 100ms.
- Images: screenshots pre-converted to AVIF/WebP at 640/1280 widths with `<picture>` + `srcset` (images are unoptimized in export), ≤ 80 KB each; captured once into `public/screens/` by a Playwright script (`scripts/screens.mjs`) — no images taken from third-party sites.
- Fonts: 1 family (Inter) self-hosted by next/font.
- No analytics script by default (if wanted: Cloudflare Web Analytics, free, cookieless).

## 9. Accessibility checklist (WCAG 2.2 AA)
- [ ] Skip link; landmarks header/nav/main/footer
- [ ] Contrast per §3, checked light + dark
- [ ] Visible focus: 2px `--focus` outline, 2px offset, never removed; `:focus-visible`
- [ ] Targets ≥ 44×44 (2.5.8)
- [ ] All form fields labelled; errors linked via `aria-describedby`; `aria-invalid`; focus to first error; success/error announced via live regions
- [ ] Theme toggle exposes state (`aria-pressed`)
- [ ] Sticky header doesn't hide focused elements (2.4.11): `scroll-padding-top: 80px` on `html`
- [ ] `prefers-reduced-motion` honoured
- [ ] `lang="en"`, page titles unique
- [ ] Keyboard-only run of every flow incl. admin
- [ ] axe-core zero serious/critical (add `@axe-core/playwright` smoke test)

## 10. Acceptance criteria
1. Every route builds statically; `out/` contains `/`, `/contact/`, `/projects/*/`, `/admin/`, sitemap.xml, robots.txt, OG PNGs at 1200×627.
2. Lighthouse CI (mobile) ≥95 in Performance, Accessibility, Best Practices, SEO on `/` and one project page.
3. Rich Results Test / schema validator: Person, WebSite, SoftwareSourceCode, BreadcrumbList valid, no errors.
4. Contact: valid submit → 201 + reference shown and row in D1; honeypot/too-fast submit → fake success, no row; 6th submit in an hour → 429 copy; offline → error state with retry and preserved text; no-JS post lands on `/contact/` with the row stored.
5. `/admin` and `/api/admin/*` return 403/redirect without Access (or token); with it, list/read/archive works.
6. Grep of built `out/` finds none of: "open to work", "hire", "available for", "opportunit", "designer", "@gmail", "Tanta", "Egypt", employer/client names (list kept outside the repo); wire it as `scripts/guardrails.sh` in CI.
7. Dark/light toggle persists, no flash on reload; reduced motion disables animations.
8. Speed & Security Toolkit featured first with live demo link to https://bloom.aladdinpop.com, repo link, the 0 → 5 / 97 → 98 result row, and a real screenshot. Exactly 4 projects on the page.

## 11. Open questions
All six v1 questions are answered in **Decisions** above. Remaining:
1. Zero Trust Free plan asks for payment details (not charged). OK to enter, or stay on `ADMIN_TOKEN` only?
2. Update the wp-speed-security README demo URL (still `aladdin-wp.freedev.app`) to bloom.aladdinpop.com?

## 12. Review notes (design review, 5 Dec 2026)
Ran `next dev` on :3071 and compared. Live state matches the v1 "current site" note; also found: title/OG say "Full-Stack Software Engineer", description is Laravel-first, home canonical lacks trailing slash, `/contact` 308-redirects to a page that doesn't exist yet.

What changed and why:
- **Decisions section added**; all owner decisions applied (email removed incl. mailto fallbacks in error/429 states, location removed from JSON-LD, headline unified to "WordPress & Full-Stack Developer", notifications deferred, grid cut to 4).
- **Featured card copy written** from the wp-speed-security README with honest numbers (Lighthouse 97 → 98 called small; headers 0 → 5 is the headline result).
- **Cloudflare facts corrected**: Functions 100k/day is shared with Workers and static assets are free; D1 adds the 100k writes/day and 500 MB/database limits; Zero Trust Free still asks for payment details, so "no card required" was wrong. Added a check that the site is a Pages project.
- **Scope cuts** (one-person portfolio): mobile menu sheet + focus trap, filter chips, prev/next nav, second web font, backdrop blur, card lift, hero proof strip (two claims were unverifiable/false), webmanifest, case studies for weak projects, `country`/`user_agent` columns, Turnstile (spam is unlikely to justify a third-party script now; revisit only if spam appears).
- **Hierarchy/SEO fixes**: lead is a `<p>` not an H2-sized heading; robots no longer disallows `/admin` (it would block the noindex); `title.absolute` on home to avoid the template duplicating the name; sitemap force-static; one JSON-LD node per project.
- **Contact states tightened**: validation timing (on submit, then live while fixing), over-limit message copy, live region present at first render, honeypot path explicit, no reply-time promise, real retention statement.
- **Admin usability**: inline-expanding list instead of a wide table + drawer (works on his phone), opening marks read, clear empty/error/signed-out states, one verb per action (PATCH archive vs DELETE forever).
- **Performance budget made realistic**: 90 KB JS was below the framework's own floor; rule is now baseline + 10 KB.
- **A11y**: theme toggle uses `aria-pressed` with a fixed label; `scroll-padding-top` for sticky header (WCAG 2.2 focus not obscured); external links same-tab.

## 13. Implementation checklist (front-end developer)
Each step is one small PR-sized change with a check. [A] = needs Ahmed's clicks in Cloudflare.
1. Measure baseline: `npm run build`, record home JS gzip and Lighthouse mobile scores in the PR.
2. Fonts and tokens: load Inter via `next/font`, remove Arial/Geist vars, add §3 CSS variables + `@theme`. Check: no Arial in computed styles.
3. Theme: inline head script + `ThemeToggle` (`aria-pressed`). Check: no flash on reload in dark mode, toggle persists.
4. Data: extend `projects.ts` (`slug`, `featured`, `type`, `results?`, `caseStudy?`), add Speed & Security Toolkit, remove Social Network and Job Board. Check: `tsc` passes, exactly 4 entries.
5. Header + hero + footer per §2.1/§2.7 with the new headline. Check: one H1, no email/location in output.
6. Featured card + 3-card grid per §2.2/§2.3. Check at 360/768/1280px.
7. Screenshots: `scripts/screens.mjs` (Playwright) for bloom.aladdinpop.com and booking.aladdinpop.com → AVIF/WebP 640/1280 ≤80 KB; code cards for Flash Sale and DentMaster. Check: CLS 0.
8. Skills + About sections (§2.4/§2.5), copy scrubbed. Check: guardrail grep.
9. SEO: `metadataBase`, per-route metadata, home `title.absolute`, trailing-slash canonicals, `sitemap.ts`, `robots.ts`, JSON-LD. Check: built HTML + schema validator.
10. OG images as `public/og/*.jpg` referenced from metadata. Check: `out/og/` has 1200×627 JPGs.
11. Case study pages for Speed & Security Toolkit and Bookwell (§2.8). Check: breadcrumb JSON-LD, unique titles.
12. `public/_headers` (cache + security headers, CSP Report-Only, `X-Robots-Tag` for `/admin/*`) + favicon/apple-touch-icon. Check: `curl -I` on a preview deploy.
13. Contact form UI with all states §5.2 against a mocked fetch. Check: keyboard-only run, axe clean, each state reachable.
14. [A] Confirm the site is a Pages project; `wrangler d1 create aladdinpop-messages`; paste the ID.
15. `wrangler.toml` D1 binding + migration `0001_messages.sql`; `functions/api/contact.ts` (validation, honeypot, time check, rate limit, 303 for form posts). Check: `wrangler pages dev out --d1=DB`, acceptance item 4 locally.
16. [A] Bind D1 to the Pages project (prod + preview); set secrets `IP_SALT`, `ADMIN_TOKEN`; apply migrations to remote.
17. Admin API (`functions/api/admin/*`) with token auth + Access JWT check; `/admin/` page (list, expand, archive/spam/delete, states). Check: 401 without token, flows work with it.
18. [A] Optional: Zero Trust Free plan (payment details asked, not charged) → Access app for `aladdinpop.com/admin*` and `/api/admin/*`, policy = ahmed3laa3132@gmail.com, one-time PIN; give `ACCESS_AUD` and `ACCESS_TEAM_DOMAIN`. Then delete `ADMIN_TOKEN`.
19. CI: `scripts/guardrails.sh`, `@axe-core/playwright` smoke test, Lighthouse CI SEO assert 90 → 95, `tsc` on `functions/`.
20. Final pass: acceptance criteria §10 on the preview URL; Ahmed reviews before merging to production.
