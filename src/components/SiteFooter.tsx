import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-2 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p>
          Built with Next.js, deployed on Cloudflare Pages ·{" "}
          <a className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-text" href={site.repo}>
            Source
          </a>
        </p>
      </div>
    </footer>
  );
}
