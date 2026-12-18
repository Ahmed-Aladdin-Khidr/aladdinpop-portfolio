"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { localePath, englishPath, type Locale } from "@/lib/i18n/routing";
import { domainNavigation } from "@/data/domain-navigation";
import { ui } from "@/lib/ui-url";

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

function Nav({ label, path, locale }: { label: string; path: string; locale: Locale }) {
  const ar = locale === "ar";
  const names: Record<string,string> = {Projects:"المشاريع",Services:"الخدمات",Blog:"المدونة",About:"نبذة عني",Contact:"تواصل"};
  return (
    <nav className="au-nav" aria-label={label}>
      <details className="pf-domain-menu" onKeyDown={event => { if (event.key === "Escape") { event.currentTarget.open = false; event.currentTarget.querySelector("summary")?.focus(); } }} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) event.currentTarget.open = false; }}>
        <summary className={path.startsWith("/domains/") ? "is-current" : undefined}>{ar ? "المجالات" : "Domains"}</summary>
        <div className="pf-domain-links">
          <Link href={localePath("/domains/", locale)} aria-current={path === "/domains/" ? "page" : undefined} onClick={event => closeMenus(event.currentTarget)}>{ar ? "كل المجالات" : "All domains"}</Link>
          {domainNavigation.map(domain => <Link key={domain.slug} href={localePath(`/domains/${domain.slug}/`,locale)} aria-current={path === `/domains/${domain.slug}/` ? "page" : undefined} onClick={event => closeMenus(event.currentTarget)}>{ar ? domain.nameAr : domain.name}</Link>)}
        </div>
      </details>
      {links.map((l) => (
        <Link key={l.href} href={localePath(l.href,locale)} aria-current={path.startsWith(l.match) ? "page" : undefined} onClick={event => closeMenus(event.currentTarget)}>
          {ar ? names[l.label] : l.label}
        </Link>
      ))}
    </nav>
  );
}

export function SiteHeader({locale="en"}: {locale?:Locale}) {
  const path = englishPath(usePathname() || "/");
  return (
    <header className="au-header">
      <div className="au-wrap au-header-in">
        <Link className="au-logo" href={localePath("/",locale)} aria-label={locale==="ar"?"أحمد علاء الدين، الرئيسية":"Ahmed Aladdin, home"}>
          <img src="/favicon.svg" alt="" width={34} height={34} />
          Ahmed Aladdin
        </Link>
        <Nav label={locale==="ar"?"القائمة الرئيسية":"Main"} path={path} locale={locale} />
        <LanguageSwitcher locale={locale} placement="header" />
        <details className="au-menu">
          <summary aria-label={locale==="ar"?"القائمة":"Menu"}>
            <svg width="22" height="22" aria-hidden="true">
              <use href={`${ui("sprite.svg")}#menu`} />
            </svg>
          </summary>
          <Nav label={locale==="ar"?"قائمة الهاتف":"Mobile"} path={path} locale={locale} />
        </details>
      </div>
      <div className="au-carpet-band" aria-hidden="true" />
    </header>
  );
}
