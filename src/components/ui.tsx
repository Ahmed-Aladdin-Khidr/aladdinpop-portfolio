import Link from "next/link";
import type { ReactNode } from "react";

export function Chip({ children }: { children: ReactNode }) {
  return <span className="rounded-lg bg-surface-2 px-2 py-0.5 font-mono text-xs text-text">{children}</span>;
}

export function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
      {items.slice(0, 5).map((s) => (
        <li key={s}>
          <Chip>{s}</Chip>
        </li>
      ))}
    </ul>
  );
}

const linkCls = "inline-flex min-h-11 items-center gap-1 font-medium text-accent underline-offset-4 hover:underline";

/** External link: same tab, arrow icon hidden from screen readers. */
export function ExternalLink({ href, children, className = linkCls }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} className={className} data-cta>
      {children}
      <span aria-hidden="true">↗</span>
    </a>
  );
}

export function InternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className={linkCls}>
      {children}
      <span aria-hidden="true">→</span>
    </Link>
  );
}

const btnBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-70";
export const buttonClass = {
  primary: `${btnBase} bg-accent text-accent-fg hover:opacity-90`,
  secondary: `${btnBase} border border-border text-text hover:border-accent`,
  ghost: `${btnBase} text-accent hover:bg-surface-2`,
};

export function Section({ id, title, children, className = "" }: { id: string; title: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-16 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-[1120px] px-4">
        <h2 id={`${id}-title`} className="text-2xl font-bold sm:text-[2rem]">
          {title}
        </h2>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
