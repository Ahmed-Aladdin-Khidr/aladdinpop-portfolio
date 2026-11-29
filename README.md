# aladdinpop.com

Portfolio of Ahmed Aladdin, Full-Stack Software Engineer (Laravel, React, Next.js, WordPress).
Live: **https://aladdinpop.com**. Each project ships on its own `*.aladdinpop.com` subdomain.

## Stack
- Next.js (App Router) as a static export, Tailwind CSS
- Cloudflare Pages: auto-deploy on merge to `main`, preview URL per PR
- GitHub Actions: lint, build and a Lighthouse budget (performance and accessibility ≥ 95, SEO ≥ 90)

## Workflow
`main` is protected. Every change goes through a branch → PR → green CI → merge → deploy.

## Run locally
```bash
npm ci
npm run dev
```

Add a project by editing `src/data/projects.ts`.
