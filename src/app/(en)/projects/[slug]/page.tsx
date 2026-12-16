import {languageAlternates} from "@/lib/i18n/routing";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Mockup } from "@/components/ProjectCard";
import { Icon } from "@/components/Sprite";
import { caseStudies, getProject, liveUrl } from "@/data/projects";
import { personId, site, social } from "@/lib/site";
import { domains } from "@/data/domains";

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
    alternates: { canonical: url, languages: languageAlternates(url) },
    ...social(url, p.caseStudy.seoTitle, p.caseStudy.seoDescription, p.ogImage ?? "/og/brand-v2.jpg", `${p.name}: ${p.type}`, "article"),
  };
}

function Block({ title, items }: { title: string; items: string[] }) {
  const id = `${title.toLowerCase().replace(/\W+/g, "-")}-h`;
  return (
    <section aria-labelledby={id} className="pf-block">
      <h2 id={id} className="au-sep">{title}</h2>
      {items.length === 1 ? (
        <p>{items[0]}</p>
      ) : (
        <ul className="pf-list">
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
        "@type": ["CreativeWork", "SoftwareSourceCode"],
        "@id": `${pageUrl}#project`,
        mainEntityOfPage: pageUrl,
        image: `${site.url}${p.ogImage}`,
        name: p.name,
        description: cs.seoDescription,
        codeRepository: p.repo,
        author: { "@type": "Person", "@id": personId, name: site.name },
        ...(p.live ? { url: p.live } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${site.url}/projects/` },
          { "@type": "ListItem", position: 3, name: p.name, item: pageUrl },
        ],
      },
    ],
  };

  const live = liveUrl(p);
  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="au-hero pf-page-hero pf-case-hero">
        <div className="au-stars" />
        <div className="au-stars s2" />
        <div className="au-moon" />
        <div className="au-tent-bottom" aria-hidden="true" />
        <div className="au-wrap pf-case-grid">
          <div>
            <nav aria-label="Breadcrumb" className="pf-crumbs">
              <Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/projects/">Projects</Link> <span aria-hidden="true">/</span>{" "}
              <span aria-current="page">{p.name}</span>
            </nav>
            <span className="au-kicker">✦ {p.type}{p.status && <> · {p.status}</>}</span>
            <h1>{p.name}</h1>
            <p className="au-lead">{cs.summary}</p>
            {p.idea && (
              <p className="pf-idea-hero">
                <strong>Business case:</strong> {p.idea}
              </p>
            )}
            <p className="pf-cta">
              {live && (
                <a className="au-btn" href={live} data-cta={`case live ${p.slug}`}>
                  {p.liveLabel ?? "Open the live site"}
                </a>
              )}
              <a className="au-btn au-btn--ghost" href={p.repo} data-cta={`case github ${p.slug}`}>
                Code on GitHub
              </a>
              {p.additionalRepos?.map((repo) => (
                <a key={repo.url} className="pf-link" href={repo.url}>{repo.label}</a>
              ))}
            </p>
            {p.additionalLinks && <p className="pf-cta" aria-label="Use this platform">
              {p.additionalLinks.map(link => <a key={link.url} className="au-btn au-btn--ghost" href={link.url}>{link.label}</a>)}
            </p>}
          </div>
          <div className="pf-case-shot">
            {p.mockup || p.image ? <Mockup p={p} eager sizes="(min-width: 900px) 540px, 92vw" /> : <div className="pf-code-shot"><Icon id="code" size={80} /></div>}
          </div>
        </div>
      </section>
      <section className="au-sec" aria-label="Case study">
        <div className="au-wrap pf-case">
          <dl className="pf-facts">
            <div><dt>Role</dt><dd>Built end to end</dd></div>
            <div><dt>Year</dt><dd>{cs.year}</dd></div>
            <div><dt>Stack</dt><dd><ul className="au-tags">{p.stack.map((t) => <li key={t}>{t}</li>)}</ul></dd></div>
          </dl>
          <div className="pf-prose">
            <Block title="Problem" items={cs.problem} />
            <Block title="What I built" items={cs.built} />
            {cs.screenshots && (
              <section className="pf-block pf-product-screens" aria-labelledby="product-screens-h">
                <h2 id="product-screens-h" className="au-sep">Real product screens</h2>
                <p>Actual interfaces captured with sample data. No real patient information is shown.</p>
                <div className="pf-screen-gallery">
                  {cs.screenshots.map((screen) => (
                    <figure key={screen.src} className={screen.width > screen.height ? "pf-screen-wide" : "pf-screen-phone"}>
                      <a href={screen.src} target="_blank" rel="noopener" aria-label={`Open full image: ${screen.caption}`}>
                        <img src={screen.src} width={screen.width} height={screen.height} alt={screen.alt} loading="lazy" decoding="async" />
                      </a>
                      <figcaption>{screen.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}
            <Block title="Technical decisions" items={cs.decisions} />
            <Block title="Results" items={cs.results} />
            {p.demoNote && <p className="pf-note">{p.demoNote}</p>}
            {domains.filter(domain => domain.projectSlugs.includes(p.slug)).map(domain => <p key={domain.slug}><Link className="pf-link" href={`/domains/${domain.slug}/`}>More in {domain.name}</Link></p>)}
            <p className="pf-cta">
              {live && <a className="au-btn" href={live}>Live site</a>}
              <a className="au-btn au-btn--ghost is-light" href={p.repo}>GitHub</a>
              <Link className="au-btn au-btn--ghost is-light" href="/projects/">All projects</Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
