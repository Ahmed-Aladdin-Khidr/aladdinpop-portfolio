import {languageAlternates} from "@/lib/i18n/routing";
import type { Metadata } from "next";
import { DomainCard } from "@/components/DomainCard";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { domains } from "@/data/domains";
import { site, social } from "@/lib/site";

const title = "Software solutions by domain";
const description = "Explore clinic, finance, commerce, education, property and community software: named owned projects, relevant production experience and what Ahmed Aladdin can build.";
export const metadata: Metadata = { title, description, alternates: { canonical: "/domains/", languages: languageAlternates("/domains/") }, ...social("/domains/", `${title} · ${site.name}`, description, "/og/brand-v2.jpg", "Ahmed Aladdin developer portfolio") };

export default function DomainsPage() {
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: title, url: `${site.url}/domains/`, description, mainEntity: { "@type": "ItemList", itemListElement: domains.map((domain, i) => ({ "@type": "ListItem", position: i + 1, name: domain.name, url: `${site.url}/domains/${domain.slug}/` })) } }} />
    <PageHero kicker="Work by domain" title={<>Software for your <span className="au-gt">field of work</span></>} lead="Websites, full-stack web solutions and Flutter apps, organized around the people and workflows they serve." />
    <section className="au-sec" aria-label="Industry domains"><div className="au-wrap">
      <p className="pf-domain-intro">My production experience spans several sectors. Some client work is confidential; named public examples here are my own projects, with demos and work in progress identified. Each domain explains what I can build and the relevant background.</p>
      <div className="au-grid pf-domains" data-qa-group>{domains.map(domain => <DomainCard key={domain.slug} domain={domain} />)}</div>
    </div></section>
  </>;
}
