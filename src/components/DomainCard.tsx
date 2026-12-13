import Link from "next/link";
import type { Domain } from "@/data/domains";

export function DomainCard({ domain, level = 2 }: { domain: Domain; level?: 2 | 3 }) {
  const Heading = level === 2 ? "h2" : "h3";
  return <article className="au-card pf-domain-card" data-qa-card>
    <Heading className="pf-card-h"><Link href={`/domains/${domain.slug}/`}>{domain.name}</Link></Heading>
    <p>{domain.description}</p>
    <div className="au-card-foot"><Link className="au-btn au-btn--sm" href={`/domains/${domain.slug}/`} data-cta={`domain ${domain.slug}`}>Explore this domain</Link></div>
  </article>;
}
