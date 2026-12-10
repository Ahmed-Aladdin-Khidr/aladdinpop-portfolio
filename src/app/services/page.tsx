import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/Sprite";
import { servicePages } from "@/data/service-pages";
import { services } from "@/data/services";
import { personId, site, social } from "@/lib/site";

const title = "WordPress & full-stack services";
const description = "Custom WordPress themes and plugins, WooCommerce, multisite and WPML, performance, security hardening, maintenance and AI-assisted full-stack work.";

export const metadata: Metadata = {
  title: "WordPress development, speed & security",
  description,
  alternates: { canonical: "/services/" },
  ...social("/services/", `${title} · ${site.name}`, description, "/og/page-services.jpg", "Services by Ahmed Aladdin"),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": services.map((s) => ({ "@type": "Service", name: s.title, description: s.long, provider: { "@id": personId } })),
};

export default function Services() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero kicker="Services" title={<>WordPress & <span className="au-gt">full-stack services</span></>} lead="WordPress production work first: built, sped up, secured and cared for. Full-stack builds when a project needs more than WordPress." />
      <section className="au-sec" aria-label="Services">
        <div className="au-wrap">
          <div className="au-grid pf-services" data-qa-group>
            {services.map((s) => (
              <article key={s.title} className="au-card" data-qa-card>
                <span className="au-ico" data-qa-icon>
                  <Icon id={s.icon} size={26} />
                </span>
                <h2 className="pf-card-h">{s.title}</h2>
                <p>{s.long}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="au-sec" aria-labelledby="specialist-services"><div className="au-wrap">
        <h2 id="specialist-services">WordPress services in detail</h2>
        <ul className="pf-list">{servicePages.map(s => <li key={s.slug}><Link href={`/services/${s.slug}/`}>{s.title}</Link><p>{s.description}</p></li>)}</ul>
      </div></section>
      <section className="au-sec au-sec--sand au-arch" aria-labelledby="proof-h">
        <div className="au-wrap pf-center">
          <div className="au-sec-title">
            <h2 id="proof-h">See it working first</h2>
            <p>Every service above has a live project behind it, with its code on GitHub.</p>
          </div>
          <p className="pf-cta pf-center">
            <Link className="au-btn" href="/#projects" data-cta="services projects">See the projects</Link>
            <Link className="au-btn au-btn--ghost is-light" href="/contact/" data-cta="services contact">Ask a question</Link>
          </p>
        </div>
      </section>
    </>
  );
}
