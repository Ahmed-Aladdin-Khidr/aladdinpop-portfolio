import {languageAlternates} from "@/lib/i18n/routing";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { domains, getDomain, resolveProjects } from "@/data/domains";
import { site, social } from "@/lib/site";
import { experienceNotes } from "@/data/experience";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return domains.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const domain = getDomain((await params).slug);
  if (!domain) return {};
  const url = `/domains/${domain.slug}/`;
  return { title: domain.title, description: domain.description, alternates: { canonical: url, languages: languageAlternates(url) }, ...social(url, `${domain.title} · ${site.name}`, domain.description, "/og/brand-v2.jpg", "Ahmed Aladdin developer portfolio") };
}
export default async function DomainPage({ params }: Props) {
  const domain = getDomain((await params).slug);
  if (!domain) notFound();
  const examples = resolveProjects(domain.projectSlugs);
  const notes = experienceNotes.filter(note => note.domainSlugs.includes(domain.slug));
  const url = `${site.url}/domains/${domain.slug}/`;
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@graph": [
      { "@type": "WebPage", name: domain.title, description: domain.description, url, about: { "@type": "Thing", name: domain.name } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` }, { "@type": "ListItem", position: 2, name: "Domains", item: `${site.url}/domains/` }, { "@type": "ListItem", position: 3, name: domain.name, item: url }] },
    ] }} />
    <PageHero kicker={domain.name} title={domain.title} lead={domain.description} />
    <section className="au-sec"><div className="au-wrap">
      <div className="pf-prose">
        <nav aria-label="Breadcrumb"><Link href="/domains/">Domains</Link> / <span aria-current="page">{domain.name}</span></nav>
        <p>{domain.introduction}</p>
        <h2 className="au-sep">What I can build</h2>
        <ul className="pf-list">{domain.capabilities.map(item => <li key={item}>{item}</li>)}</ul>
        <p className="pf-cta"><Link className="au-btn" href="/contact/" data-cta={`domain contact ${domain.slug}`}>Discuss your project</Link></p>
      </div>
      {examples.length > 0 && <section className="pf-domain-examples" aria-labelledby="examples-h"><h2 id="examples-h" className="au-sep">My owned projects in this domain</h2><div className="au-grid pf-projects" data-qa-group>{examples.map(project => <ProjectCard key={project.slug} p={project} />)}</div></section>}
      <aside className="pf-prose pf-domain-background" aria-label="Relevant background"><h2>Relevant background</h2><p>{domain.background}</p></aside>
      {notes.length > 0 && <section className="pf-prose" aria-labelledby="experience-h"><h2 id="experience-h" className="au-sep">Experience notes</h2><ul className="pf-list">{notes.map(note => <li key={note.slug}><h3><Link className="pf-link" href={`/experience/${note.slug}/`}>{note.title}</Link></h3><p>{note.summary}</p></li>)}</ul></section>}
      <div className="pf-prose"><h2 className="au-sep">Start with your workflow</h2><p>{domain.enquiry}</p><p className="pf-cta"><Link className="au-btn" href="/contact/" data-cta={`domain brief ${domain.slug}`}>Send a short brief</Link><Link className="pf-link" href="/domains/">Explore other domains</Link></p></div>
    </div></section>
  </>;
}
