import Link from "next/link";
import { Icon } from "@/components/Sprite";
import { liveUrl, type Project } from "@/data/projects";

export function Mockup({ p, eager = false, sizes = "(min-width: 1180px) 360px, (min-width: 760px) 45vw, 92vw" }: { p: Project; eager?: boolean; sizes?: string }) {
  if (!p.mockup) return null;
  return (
    <img
      src={`/mockups/${p.mockup}-800.webp`}
      srcSet={`/mockups/${p.mockup}-800.webp 800w, /mockups/${p.mockup}-1600.webp 1600w`}
      sizes={sizes}
      width={1600}
      height={1000}
      alt={`${p.name} shown on a laptop`}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      {...(eager ? { fetchPriority: "high" as const } : {})}
    />
  );
}

export function ProjectCard({ p }: { p: Project }) {
  const live = liveUrl(p);
  return (
    <article className="au-card pf-project" data-qa-card>
      <Link href={`/projects/${p.slug}/`} className="au-media" tabIndex={-1} aria-hidden="true">
        <Mockup p={p} />
      </Link>
      <p className="pf-type">{p.type}</p>
      <h3>
        <Link href={`/projects/${p.slug}/`}>{p.name}</Link>
      </h3>
      <p className="pf-idea">
        <strong>Business idea:</strong> {p.idea}
      </p>
      <ul className="au-tags" aria-label="Stack">
        {p.stack.slice(0, 4).map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <div className="au-card-foot">
        <Link className="au-btn au-btn--sm" href={`/projects/${p.slug}/`} data-cta={`case ${p.slug}`}>
          Case study
        </Link>
        {live && (
          <a className="pf-link" href={live} data-cta={`live ${p.slug}`}>
            Live site <Icon id="external" size={16} />
          </a>
        )}
        <a className="pf-link" href={p.repo} data-cta={`github ${p.slug}`}>
          GitHub <Icon id="github" size={16} />
        </a>
      </div>
    </article>
  );
}
