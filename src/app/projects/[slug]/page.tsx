import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ProjectMedia } from "@/components/ProjectMedia";
import { Chips, ExternalLink, buttonClass } from "@/components/ui";
import { caseStudies, getProject } from "@/data/projects";
import { personId, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p?.caseStudy) return {};
  const url = `/projects/${p.slug}/`;
  return {
    title: { absolute: `${p.caseStudy.seoTitle} · ${site.name}` },
    description: p.caseStudy.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: p.caseStudy.seoTitle,
      description: p.caseStudy.seoDescription,
      images: [{ url: p.ogImage ?? site.ogImage.url, width: 1200, height: 627, type: "image/jpeg", alt: `${p.name}: ${p.type}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: p.caseStudy.seoTitle,
      description: p.caseStudy.seoDescription,
      images: [p.ogImage ?? site.ogImage.url],
    },
  };
}

function Block({ title, items }: { title: string; items: string[] }) {
  const id = `${title.toLowerCase().replace(/\W+/g, "-")}-h`;
  return (
    <section aria-labelledby={id} className="mt-12">
      <h2 id={id} className="text-2xl font-bold">
        {title}
      </h2>
      {items.length === 1 ? (
        <p className="mt-4 text-muted">{items[0]}</p>
      ) : (
        <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
          {items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p?.caseStudy) notFound();
  const cs = p.caseStudy;
  const pageUrl = `${site.url}/projects/${p.slug}/`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareSourceCode",
        name: p.name,
        description: cs.seoDescription,
        codeRepository: p.repo,
        programmingLanguage: "PHP",
        author: { "@type": "Person", "@id": personId, name: site.name },
        ...(p.live ? { url: p.live } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${site.url}/#projects` },
          { "@type": "ListItem", position: 3, name: p.name, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <article className="mx-auto max-w-[1120px] px-4 py-12 sm:py-16">
      <JsonLd data={jsonLd} />
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-1">
          <li>
            <Link href="/" className="inline-flex min-h-11 items-center hover:text-text">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/#projects" className="inline-flex min-h-11 items-center hover:text-text">
              Projects
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <span aria-current="page">{p.name}</span>
          </li>
        </ol>
      </nav>

      <div className="mt-4 max-w-[68ch]">
        <span className="inline-block rounded-full border border-border px-2.5 py-0.5 text-xs font-medium text-muted">
          {p.type}
        </span>
        <h1 className="mt-3 text-[clamp(2.25rem,5vw,3.25rem)] font-bold">{p.name}</h1>
        <p className="mt-4 text-lg text-muted">{cs.summary}</p>
        <p className="mt-6 flex flex-wrap gap-3">
          {p.live && (
            <a href={p.live} className={buttonClass.primary}>
              {p.liveLabel ?? "Open the live demo"} <span aria-hidden="true">↗</span>
            </a>
          )}
          <a href={p.repo} className={buttonClass.secondary}>
            Code on GitHub <span aria-hidden="true">↗</span>
          </a>
        </p>
      </div>

      <dl className="mt-8 grid gap-4 rounded-[14px] border border-border bg-surface p-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <dt className="text-muted">Role</dt>
          <dd className="mt-1 font-medium">Built end to end</dd>
        </div>
        <div>
          <dt className="text-muted">Stack</dt>
          <dd className="mt-1">
            <Chips items={p.stack} />
          </dd>
        </div>
        <div>
          <dt className="text-muted">Year</dt>
          <dd className="mt-1 font-medium">{cs.year}</dd>
        </div>
        <div>
          <dt className="text-muted">Links</dt>
          <dd className="flex flex-wrap gap-x-4">
            {p.live && <ExternalLink href={p.live}>{p.liveLabel ?? "Live demo"}</ExternalLink>}
            <ExternalLink href={p.repo}>Code</ExternalLink>
          </dd>
        </div>
      </dl>

      <div className="mt-8">
        <ProjectMedia project={p} eager sizes="(min-width: 1120px) 1088px, 100vw" />
      </div>

      <div className="max-w-[68ch]">
        <Block title="Problem" items={cs.problem} />
        <Block title="What I built" items={cs.built} />
        <Block title="Technical decisions" items={cs.decisions} />
        <Block title="Results" items={cs.results} />
        <section aria-labelledby="links-h" className="mt-12">
          <h2 id="links-h" className="text-2xl font-bold">
            Links
          </h2>
          <p className="mt-2 flex flex-wrap gap-x-6">
            {p.live && <ExternalLink href={p.live}>{p.liveLabel ?? "Live demo"}</ExternalLink>}
            <ExternalLink href={p.repo}>Source code on GitHub</ExternalLink>
          </p>
          {p.demoNote && <p className="text-sm text-muted">{p.demoNote}</p>}
        </section>
      </div>
    </article>
  );
}
