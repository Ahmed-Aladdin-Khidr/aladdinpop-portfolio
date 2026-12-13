"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { domainNavigation } from "@/data/domain-navigation";

const links = [
  { href: "/projects/", label: "Projects", match: "/projects/" },
  { href: "/services/", label: "Services", match: "/services/" },
  { href: "/blog/", label: "Blog", match: "/blog/" },
  { href: "/about/", label: "About", match: "/about/" },
  { href: "/contact/", label: "Contact", match: "/contact/" },
];

function closeMenus(link: HTMLElement) {
  for (let node = link.parentElement; node; node = node.parentElement) if (node instanceof HTMLDetailsElement) node.open = false;
}

function Nav({ label, path }: { label: string; path: string }) {
  return (
    <nav className="au-nav" aria-label={label}>
      <details className="pf-domain-menu" onKeyDown={event => { if (event.key === "Escape") { event.currentTarget.open = false; event.currentTarget.querySelector("summary")?.focus(); } }} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) event.currentTarget.open = false; }}>
        <summary className={path.startsWith("/domains/") ? "is-current" : undefined}>Domains</summary>
        <div className="pf-domain-links">
          <Link href="/domains/" aria-current={path === "/domains/" ? "page" : undefined} onClick={event => closeMenus(event.currentTarget)}>All domains</Link>
          {domainNavigation.map(domain => <Link key={domain.slug} href={`/domains/${domain.slug}/`} aria-current={path === `/domains/${domain.slug}/` ? "page" : undefined} onClick={event => closeMenus(event.currentTarget)}>{domain.name}</Link>)}
        </div>
      </details>
      {links.map((l) => (
        <Link key={l.href} href={l.href} aria-current={path.startsWith(l.match) ? "page" : undefined} onClick={event => closeMenus(event.currentTarget)}>
          {l.label}
        </Link>
      ))}
    </nav>
  );
}

export function SiteHeader() {
  const path = usePathname() || "/";
  return (
    <header className="au-header">
      <div className="au-wrap au-header-in">
        <Link className="au-logo" href="/" aria-label="Ahmed Aladdin, home">
          <img src="/favicon.svg" alt="" width={34} height={34} />
          Ahmed Aladdin
        </Link>
        <Nav label="Main" path={path} />
        <details className="au-menu">
          <summary aria-label="Menu">
            <svg width="22" height="22" aria-hidden="true">
              <use href="/aladdin-ui/v1/sprite.svg#menu" />
            </svg>
          </summary>
          <Nav label="Mobile" path={path} />
        </details>
      </div>
      <div className="au-carpet-band" aria-hidden="true" />
    </header>
  );
}
