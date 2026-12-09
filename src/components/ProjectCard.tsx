import Link from "next/link";
import type { Project } from "@/data/projects";
import { ProjectMedia } from "./ProjectMedia";
import { Chips, ExternalLink, InternalLink } from "./ui";

function Links({ p }: { p: Project }) {
  return (
    <p className="flex flex-wrap gap-x-5 text-sm">
      {p.live && <ExternalLink href={p.live}>{p.liveLabel ?? "Live demo"}</ExternalLink>}
      <ExternalLink href={p.repo}>Code</ExternalLink>
      {p.caseStudy && <InternalLink href={`/projects/${p.slug}/`}>Case study</InternalLink>}
    </p>
  );
}

function Title({ p, className }: { p: Project; className: string }) {
  return (
    <h3 className={className}>
      {p.caseStudy ? (
        <Link href={`/projects/${p.slug}/`} className="hover:text-accent">
          {p.name}
        </Link>
      ) : (
        p.name
      )}
    </h3>
  );
}

const badge = "inline-block rounded-full border border-border px-2.5 py-0.5 text-xs font-medium text-muted";

export function FeaturedProject({ p }: { p: Project }) {
  return (
    <article className="grid gap-6 rounded-[14px] border border-border bg-surface p-4 hover:border-accent sm:p-6 lg:grid-cols-2 lg:gap-8">
      <ProjectMedia project={p} sizes="(min-width: 1024px) 520px, 100vw" />
      <div className="flex flex-col gap-4">
        <span className={`${badge} self-start`}>{p.type}</span>
        <Title p={p} className="text-2xl font-bold" />
        <p className="max-w-[68ch] text-muted">{p.blurb}</p>
        {p.results && (
          <div>
            <dl className="flex flex-wrap gap-3 font-mono text-sm">
              {p.results.map((r) => (
                <div key={r.label} className="rounded-lg border border-border bg-bg px-3 py-2">
                  <dt className="text-muted">{r.label}</dt>
                  <dd className="font-semibold">{r.value}</dd>
                </div>
              ))}
            </dl>
            {p.resultsNote && <p className="mt-2 text-sm text-muted">{p.resultsNote}</p>}
          </div>
        )}
        <Chips items={p.stack} />
        <Links p={p} />
        {p.demoNote && <p className="-mt-2 text-sm text-muted">{p.demoNote}</p>}
      </div>
    </article>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="flex h-full flex-col gap-3 rounded-[14px] border border-border bg-surface p-4 hover:border-accent">
      <ProjectMedia project={p} sizes="(min-width: 1024px) 340px, 100vw" />
      <span className={`${badge} mt-1 self-start`}>{p.type}</span>
      <Title p={p} className="text-lg font-semibold" />
      <p className="line-clamp-3 text-sm text-muted">{p.blurb}</p>
      <Chips items={p.stack} />
      <div className="mt-auto">
        <Links p={p} />
      </div>
    </article>
  );
}
