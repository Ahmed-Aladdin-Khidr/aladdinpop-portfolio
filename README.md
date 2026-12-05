# aladdinpop.com

Portfolio of Ahmed Aladdin, WordPress & Full-Stack Developer.
Live: **https://aladdinpop.com**. Design/UX/SEO spec: `design/SPEC.md`.

## Stack
- Next.js 15 (App Router) as a static export (`out/`), Tailwind CSS 4, Inter via `next/font`
- Cloudflare Pages (Git integration): static site + Pages Functions in `functions/` (contact + admin API) + D1
- GitHub Actions: lint, Functions type-check, build, guardrails grep, Lighthouse budget (≥95)

## Run locally
```bash
npm ci
npm run dev                      # site only (no API)

# Site + Functions + local D1
npm run build
npm run db:migrate:local         # creates the tables in .wrangler/ (local only)
printf 'IP_SALT=dev-salt-please-change\nADMIN_TOKEN=%s\n' "$(openssl rand -hex 24)" > .dev.vars
npm run pages:dev                # http://localhost:8788, admin at /admin/
ADMIN_TOKEN=<token from .dev.vars> npm run test:e2e   # Playwright + axe smoke test
npm run guardrails               # banned wording check on out/
```
Screenshots: `npm run screens` (Playwright + `cwebp`/`dwebp`/`avifenc`) writes `public/screens/*.{avif,webp}`.

Add a project in `src/data/projects.ts` (a `caseStudy` field creates `/projects/<slug>/`).

## Contact messages (Cloudflare, one-time setup by the owner)
The code is ready; these steps change the Cloudflare account, so they are run by hand:

```bash
# 1. Create the database, then paste the printed database_id into wrangler.toml
npx wrangler d1 create aladdinpop-messages

# 2. Create the tables in the remote database
npx wrangler d1 migrations apply aladdinpop-messages --remote

# 3. Secrets for the Pages project (each prompts for the value)
openssl rand -hex 32   # use one value for IP_SALT, another for ADMIN_TOKEN (≥32 chars)
npx wrangler pages secret put IP_SALT --project-name aladdinpop-portfolio
npx wrangler pages secret put ADMIN_TOKEN --project-name aladdinpop-portfolio
```
4. Dashboard → Workers & Pages → aladdinpop-portfolio → Settings → Bindings → add **D1 database**, variable name `DB`, database `aladdinpop-messages`, for **Production and Preview**. Redeploy.
5. Open `https://aladdinpop.com/admin/`, paste the `ADMIN_TOKEN`, check the inbox. Send a test message from `/contact/`.

Optional later (Cloudflare Access, the Zero Trust Free plan asks for payment details): create an Access app for `aladdinpop.com/admin*` and `aladdinpop.com/api/admin/*` with a one-time-PIN policy, then set env vars `ACCESS_TEAM_DOMAIN` (e.g. `team.cloudflareaccess.com`) and `ACCESS_AUD`. The admin API already accepts a valid Access JWT; once it works, delete `ADMIN_TOKEN` to turn off the token fallback.

Before steps 1–4 are done the site still works: `/api/contact` answers 503 `not_configured`, the form shows "The contact form isn't available right now… reach me on LinkedIn" (no-JS: the error banner), and `/admin/` shows "Inbox not configured yet".

Retention: each accepted message also deletes messages older than 12 months (and stale rate-limit rows). Manual purge if needed:
```bash
npx wrangler d1 execute aladdinpop-messages --remote --command "DELETE FROM messages WHERE created_at < strftime('%Y-%m-%dT%H:%M:%SZ','now','-12 months')"
```

## Workflow
`main` is protected. Every change goes through a branch → PR → green CI → merge → deploy.
