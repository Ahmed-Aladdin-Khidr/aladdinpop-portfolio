import {languageAlternates} from "@/lib/i18n/routing";
import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { ProjectCard } from "@/components/ProjectCard";
import { Icon } from "@/components/Sprite";
import { DomainShowcase } from "@/components/DomainShowcase";
import { domains, workGroups } from "@/data/domains";
import { mainProjects } from "@/data/projects";
import { services } from "@/data/services";
import { personId, site, social } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name}: ${site.headline}` },
  description: site.description,
  alternates: { canonical: "/", languages: languageAlternates("/") },
  ...social("/", `${site.name}: ${site.headline}`, site.description, site.ogImage.url, site.ogImage.alt, "website", { width: site.ogImage.width, height: site.ogImage.height }),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": `${site.url}/#webpage`, url: `${site.url}/`, name: `${site.name}: ${site.headline}`, mainEntity: { "@id": personId }, primaryImageOfPage: { "@type": "ImageObject", url: `${site.url}${site.ogImage.url}`, width: site.ogImage.width, height: site.ogImage.height } },
    { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: `${site.url}/`, publisher: { "@id": personId } },
    {
      "@type": "Person",
      "@id": personId,
      name: site.fullName,
      alternateName: site.name,
      jobTitle: site.headline,
      url: `${site.url}/`,
      image: `${site.url}/img/ahmed-460.webp`,
      sameAs: [site.github, site.linkedin],
      knowsAbout: ["WordPress", "WooCommerce", "PHP", "WPML", "Web performance", "WordPress security", "Next.js", "Cloudflare Workers", "Full-stack web development", "Flutter", "Software engineering", "CI/CD"],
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
          description: p.idea ?? p.blurb,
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

      <section className="au-sec pf-domain-section" aria-labelledby="domains-h"><div className="au-wrap">
        <div className="au-sec-title"><h2 id="domains-h">Solutions by domain</h2><p>Explore what I can build for your field, with named owned projects and a brief view of relevant experience.</p></div>
        <DomainShowcase slides={domains.map(domain => {
          const scenes: Record<string, { image: string; imageAlt: string; imageLabel: string; headline: string; description: string }> = {
            "clinics-healthcare": { image: "/project-images/bookwell-clinic-platform-1200.webp", imageAlt: "Bookwell AI assistant suggesting an appointment on web and phone, with sample data", imageLabel: "Featured platform · Bookwell · web and mobile", headline: "A calmer clinic workflow", description: "Bookwell connects appointments, reception and private clinic queues across web and mobile." },
            "finance-data": { image: "/mockups/market-pulse-800.webp", imageAlt: "Owned Market Pulse live market dashboard", imageLabel: "Owned project · Market Pulse · public data and practice trades", headline: "Live data, clearly presented", description: "Financial websites and API dashboards, with Market Pulse." },
            "commerce-retail": { image: "/mockups/bloom-800.webp", imageAlt: "Owned Bloom and Root fictional shop website", imageLabel: "Owned project · Bloom & Root fictional shop demo", headline: "Storefront to checkout", description: "Owned WooCommerce storefront and checkout API projects." },
            "education-training": { image: "/domain-scenes/education.svg", imageAlt: "Illustration of courses, quizzes and learner progress", imageLabel: "Capability illustration · production experience summarized anonymously", headline: "Learning across web and mobile", description: "Learning websites and Flutter apps, backed by production experience." },
            "property-real-estate": { image: "/domain-scenes/property.svg", imageAlt: "Illustration of property content, search and enquiries", imageLabel: "Capability illustration · production experience summarized anonymously", headline: "Property search to enquiry", description: "Property listings and enquiry journeys, backed by WordPress experience." },
            "communities-hiring": { image: "/project-images/social-network.webp", imageAlt: "Owned social network demo architecture", imageLabel: "Owned project · Social Network frontend and API demo", headline: "People, content and roles", description: "Community and hiring projects in React, Node.js and Laravel." },
          };
          return { slug: domain.slug, name: domain.name, ...scenes[domain.slug], examples: workGroups.find(group => group.href === `/domains/${domain.slug}/`)?.projects.map(project => ({ name: project.slug === "bookwell-clinic-platform" ? "Bookwell Platform" : project.name, href: `/projects/${project.slug}/` })) ?? [] };
        })} />
      </div></section>

      <section id="projects" className="au-sec au-arch" aria-labelledby="projects-h">
        <div className="au-wrap">
          <div className="au-sec-title">
            <div className="au-orn"><i /></div>
            <h2 id="projects-h">Featured projects</h2>
            <p>A selection of my owned projects, with case studies, public code and clear release status.</p>
          </div>
          <div className="au-grid pf-projects" data-qa-group>{mainProjects.map(project => <ProjectCard key={project.slug} p={project} />)}</div>
          <p className="pf-cta"><Link className="au-btn au-btn--ghost" href="/projects/">Browse all projects</Link></p>

        </div>
      </section>

      <section className="au-sec au-sec--sand au-arch" aria-labelledby="services-h">
        <div className="au-wrap">
          <div className="au-sec-title">
            <div className="au-orn"><i /></div>
            <h2 id="services-h">Services</h2>
            <p>WordPress websites, full-stack web solutions and Flutter apps for mobile and desktop, with AI tools supporting the work.</p>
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
              My strongest production experience is WordPress: custom themes and plugins, WooCommerce, multisite and WPML,
              speed and security. I also develop full-stack web solutions and Flutter apps. AI tools support the work; I review and test the changes.
            </p>
            <p>I&apos;ve worked on many live production projects. This portfolio showcases my own projects, products and work I can share; NDA-covered names and private details stay confidential.</p>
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
            <p>Need a WordPress website, a web solution or a Flutter app? Send a short brief and I will reply by e-mail.</p>
          </div>
          <Link className="au-btn" href="/contact/" data-cta="home contact">
            Get in touch
          </Link>
        </div>
      </section>
    </>
  );
}
