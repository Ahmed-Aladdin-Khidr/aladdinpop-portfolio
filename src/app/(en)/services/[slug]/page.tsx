import {languageAlternates} from "@/lib/i18n/routing";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { servicePages } from "@/data/service-pages";
import { personId, site, social } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return servicePages.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = servicePages.find(s => s.slug === slug);
  if (!service) return {};
  const url = `/services/${service.slug}/`;
  return { title: service.title, description: service.description, alternates: { canonical: url, languages: languageAlternates(url) }, ...social(url, `${service.title} · ${site.name}`, service.description, "/og/page-services.jpg", service.title) };
}
export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = servicePages.find(s => s.slug === slug);
  if (!service) notFound();
  const url = `${site.url}/services/${service.slug}/`;
  const data = { "@context": "https://schema.org", "@graph": [
    { "@type": "Service", "@id": `${url}#service`, name: service.title, description: service.description, url, provider: { "@type": "Person", "@id": personId, name: site.name, url: `${site.url}/` } },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services/` },
      { "@type": "ListItem", position: 3, name: service.title, item: url },
    ] },
  ] };
  return <>
    <JsonLd data={data} />
    <PageHero kicker="WordPress services" title={service.title} lead={service.description} />
    <section className="au-sec"><div className="au-wrap pf-prose">
      <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/services/">Services</Link> / <span aria-current="page">{service.title}</span></nav>
      <p>{service.intro}</p>
      <h2 className="au-sep">What the work covers</h2><ul className="pf-list">{service.work.map(item => <li key={item}>{item}</li>)}</ul>
      <h2 className="au-sep">What you receive</h2><p>{service.outcomes}</p>
      {service.details?.map(section => <div key={section.title}><h2 className="au-sep">{section.title}</h2><p>{section.text}</p></div>)}
      <h2 className="au-sep">See the implementation</h2><p><Link href={`/projects/${service.project}/`}>{service.projectName}</Link>: a personal project with a public case study and source code.</p>
      {service.proof && <ul className="pf-list">{service.proof.map(project => <li key={project.slug}><Link href={`/projects/${project.slug}/`}>{project.label}</Link><p>{project.note}</p></li>)}</ul>}
      <h2 className="au-sep">Discuss your site</h2><p>{service.contact}</p>
      <p className="pf-cta"><Link className="au-btn" href="/contact/" data-cta={`service contact ${service.slug}`}>Discuss a WordPress project</Link></p>
      <h2 className="au-sep">Related services</h2><ul className="pf-list">{servicePages.filter(s => s.slug !== service.slug).map(s => <li key={s.slug}><Link href={`/services/${s.slug}/`}>{s.title}</Link></li>)}</ul>
    </div></section>
  </>;
}
