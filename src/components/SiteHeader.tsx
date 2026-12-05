import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "/#projects", label: "Projects" },
  { href: "/#about", label: "About" },
  { href: "/contact/", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 h-16 border-b border-border bg-bg">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-30 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-fg"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-full max-w-[1120px] items-center gap-3 px-4">
        <Link href="/" className="shrink-0 font-semibold tracking-tight hover:text-accent">
          Ahmed Aladdin
        </Link>
        <nav aria-label="Main" className="ml-auto min-w-0 overflow-x-auto">
          <ul className="flex items-center">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-11 items-center px-2 text-sm font-medium text-muted hover:text-text sm:px-3"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
