import {languageAlternates} from "@/lib/i18n/routing";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { domains, resolveProjects } from "@/data/domains";
import { experienceNotes, getExperienceNote } from "@/data/experience";
import { personId, site, social } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return experienceNotes.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const note = getExperienceNote((await params).slug); if (!note) return {};
  const url = `/experience/${note.slug}/`;
  return { title: `${note.title} — experience`, description: note.summary, alternates: { canonical: url, languages: languageAlternates(url) }, ...social(url, `${note.title} · ${site.name}`, note.summary, "/og/brand-v2.jpg", "Ahmed Aladdin developer portfolio") };
}
export default async function ExperiencePage({ params }: Props) {
  const note = getExperienceNote((await params).slug); if (!note) notFound();
  const related = domains.filter(domain => note.domainSlugs.includes(domain.slug));
  const owned = note.slug === "financial-web-integrations" ? resolveProjects(["market-pulse"]) : note.slug === "commerce-production-websites" ? resolveProjects(["bloom-and-root", "flash-sale"]) : [];
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", name: note.title, description: note.summary, url: `${site.url}/experience/${note.slug}/`, author: { "@type": "Person", "@id": personId, name: site.name } }} />
    <PageHero kicker="Anonymized production experience" title={note.title} lead={note.summary} />
    <section className="au-sec"><article className="au-wrap pf-prose">
      <p>By <Link href="/about/">Ahmed Aladdin</Link> · Experience note</p>
      <p>{note.context}</p><h2 className="au-sep">What I worked on</h2><ul className="pf-list">{note.work.map(item => <li key={item}>{item}</li>)}</ul>
      <p className="pf-note">This is a general experience summary. Client names, private code and confidential implementation details are not shared.</p>
      <h2 className="au-sep">What I can build now</h2><p>{note.now}</p>
      {owned.length > 0 && <><h2 className="au-sep">Related owned work</h2><ul className="pf-list">{owned.map(project => <li key={project.slug}><Link className="pf-link" href={`/projects/${project.slug}/`}>{project.name}</Link></li>)}</ul></>}
      <h2 className="au-sep">Explore the domain</h2><ul className="pf-list">{related.map(domain => <li key={domain.slug}><Link className="pf-link" href={`/domains/${domain.slug}/`}>{domain.name}: capabilities and owned work</Link></li>)}</ul>
      <p className="pf-cta"><Link className="au-btn" href="/contact/" data-cta={`experience contact ${note.slug}`}>Discuss your project</Link></p>
    </article></section>
  </>;
}
