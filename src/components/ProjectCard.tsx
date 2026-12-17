import {localePath,type Locale} from "@/lib/i18n/routing";
import Link from "next/link";
import { Icon } from "@/components/Sprite";
import { liveUrl, type Project } from "@/data/projects";

export function Mockup({ p, eager = false, locale = "en", sizes = "(min-width: 1180px) 360px, (min-width: 760px) 45vw, 92vw" }: { p: Project; eager?: boolean; locale?: Locale; sizes?: string }) {
  if (p.image) return (
    <img className="pf-project-image" src={p.image.src} srcSet={p.image.srcSet} sizes={p.image.srcSet ? sizes : undefined} width={p.image.width} height={p.image.height} alt={p.image.alt}
      loading={eager ? "eager" : "lazy"} decoding="async" {...(eager ? { fetchPriority: "high" as const } : {})} />
  );
  if (!p.mockup) return null;
  return (
    <img
      src={`/mockups/${p.mockup}-800.webp`}
      srcSet={`/mockups/${p.mockup}-800.webp 800w, /mockups/${p.mockup}-1600.webp 1600w`}
      sizes={sizes}
      width={1600}
      height={1000}
      alt={locale === "ar" ? p.name : `${p.name} shown on a laptop`}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      {...(eager ? { fetchPriority: "high" as const } : {})}
    />
  );
}

export function ProjectCard({ p, headingLevel = 3, locale="en" }: { p: Project; headingLevel?: 3 | 4; locale?:Locale }) {
  const live = liveUrl(p);
  const Heading = headingLevel === 4 ? "h4" : "h3";
  return (
    <article className="au-card pf-project" data-qa-card>
      <Link href={localePath(`/projects/${p.slug}/`,locale)} className="au-media" tabIndex={-1} aria-hidden="true">
        <Mockup p={p} locale={locale} />
      </Link>
      <p className="pf-type">{p.type}{p.status && <> · {p.status}</>}</p>
      <Heading>
        <Link href={localePath(`/projects/${p.slug}/`,locale)}>{p.name}</Link>
      </Heading>
      <p className="pf-idea">
        {p.idea ? <><strong>{locale==="ar"?"الفكرة التجارية:":"Business case:"}</strong> {p.idea}</> : p.blurb}
      </p>
      <ul className="au-tags" aria-label={locale==="ar"?"التقنيات":"Stack"}>
        {p.stack.slice(0, 4).map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <div className="au-card-foot">
        <Link className="au-btn au-btn--sm" href={localePath(`/projects/${p.slug}/`,locale)} data-cta={`case ${p.slug}`}>
          {locale==="ar"?"دراسة الحالة":"Case study"}
        </Link>
        {live && (
          <a className="pf-link" href={live} data-cta={`live ${p.slug}`}>
            {locale==="ar"?"الموقع المباشر":"Live site"} <Icon id="external" size={16} />
          </a>
        )}
        <a className="pf-link" href={p.repo} data-cta={`github ${p.slug}`}>
          GitHub <Icon id="github" size={16} />
        </a>
      </div>
    </article>
  );
}
