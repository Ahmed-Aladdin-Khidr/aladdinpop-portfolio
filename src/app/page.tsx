import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { ProjectCard } from "@/components/ProjectCard";
import { Icon } from "@/components/Sprite";
import { mainProjects, moreProjects, liveUrl } from "@/data/projects";
import { services } from "@/data/services";
import { personId, site, social } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name}: ${site.headline}` },
  description: site.description,
  alternates: { canonical: "/" },
  ...social("/", `${site.name}: ${site.headline}`, site.description, "/og/brand-v2.jpg", "Ahmed Aladdin, WordPress & full-stack developer"),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: `${site.url}/`, publisher: { "@id": personId } },
    {
      "@type": "Person",
      "@id": personId,
      name: site.name,
      jobTitle: site.headline,
      url: `${site.url}/`,
      image: `${site.url}/img/ahmed-460.webp`,
      sameAs: [site.github, site.linkedin],
      knowsAbout: ["WordPress", "WooCommerce", "PHP", "WPML", "Web performance", "WordPress security", "Next.js", "Cloudflare Workers"],
    },
    {
      "@type": "ItemList",
      name: "Projects",
      itemListElement: mainProjects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: p.name,
          description: p.idea,
          url: `${site.url}/projects/${p.slug}/`,
          image: `${site.url}${p.ogImage}`,
          creator: { "@id": personId },
          ...(p.live ? { sameAs: [p.live, p.repo] } : { sameAs: [p.repo] }),
        },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Hero />

      <section id="projects" className="au-sec au-arch" aria-labelledby="projects-h">
        <div className="au-wrap">
          <div className="au-sec-title">
            <div className="au-orn"><i /></div>
            <h2 id="projects-h">Projects</h2>
            <p>Five live projects, each built around a real business case, running on its own subdomain with public code.</p>
          </div>
          <div className="au-grid pf-projects" data-qa-group>
            {mainProjects.map((p) => (
              <ProjectCard key={p.slug} p={p} />
            ))}
          </div>
          <h3 className="pf-more-h">More code</h3>
          <ul className="pf-more">
            {moreProjects.map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}/`}>{p.name}</Link> <span>· {p.type}</span>
                {liveUrl(p) && <a href={liveUrl(p)}>live</a>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="au-sec au-sec--sand au-arch" aria-labelledby="services-h">
        <div className="au-wrap">
          <div className="au-sec-title">
            <div className="au-orn"><i /></div>
            <h2 id="services-h">Services</h2>
            <p>WordPress production work first, plus full-stack builds with AI in the loop.</p>
          </div>
          <div className="au-grid pf-services" data-qa-group>
            {services.map((s) => (
              <article key={s.title} className="au-card" data-qa-card>
                <span className="au-ico" data-qa-icon>
                  <Icon id={s.icon} size={26} />
                </span>
                <h3>{s.title}</h3>
                <p>{s.short}</p>
              </article>
            ))}
          </div>
          <p className="pf-center">
            <Link className="au-btn au-btn--ghost is-light" href="/services/" data-cta="home services">
              All services
            </Link>
          </p>
        </div>
      </section>

      <section className="au-sec au-sec--night au-arch" aria-labelledby="about-h">
        <div className="au-wrap pf-about">
          <figure className="au-portrait">
            <img src="/img/ahmed-240.webp" srcSet="/img/ahmed-240.webp 240w, /img/ahmed-460.webp 460w" sizes="220px" width={220} height={220} alt="Ahmed Aladdin" loading="lazy" />
          </figure>
          <div>
            <h2 id="about-h" className="au-sep">About</h2>
            <p>
              I build and run WordPress in production: custom themes and plugins, WooCommerce, multisite and WPML, speed and
              security. AI tools make me faster; tests, CI and a QA pass on every page keep the result honest.
            </p>
            <p className="pf-cta">
              <Link className="au-btn" href="/about/" data-cta="home about">About me</Link>
              <a className="au-btn au-btn--ghost" href={site.linkedin} data-cta="home linkedin">LinkedIn</a>
              <a className="au-btn au-btn--ghost" href={site.github} data-cta="home github">GitHub</a>
            </p>
          </div>
        </div>
      </section>

      <section className="au-sec au-arch" aria-labelledby="contact-h">
        <div className="au-wrap pf-center">
          <div className="au-sec-title">
            <div className="au-orn"><i /></div>
            <h2 id="contact-h">Contact</h2>
            <p>Need a WordPress site built, sped up or secured? Send a short brief and I will reply by e-mail.</p>
          </div>
          <Link className="au-btn" href="/contact/" data-cta="home contact">
            Get in touch
          </Link>
        </div>
      </section>
    </>
  );
}
