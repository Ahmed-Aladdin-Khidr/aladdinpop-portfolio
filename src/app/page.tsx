import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { FeaturedProject, ProjectCard } from "@/components/ProjectCard";
import { ExternalLink, Section, buttonClass } from "@/components/ui";
import { featured, others } from "@/data/projects";
import { personId, site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} — ${site.headline}` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { url: "/", title: `${site.name} — ${site.headline}`, description: site.description, images: [site.ogImage] },
};

const skills = [
  { title: "WordPress", items: ["Custom plugins", "Block themes", "Gutenberg", "WooCommerce", "ACF", "WPML"] },
  { title: "Front-end", items: ["React", "Next.js", "TypeScript", "Accessibility", "Core Web Vitals"] },
  { title: "Back-end & data", items: ["PHP", "Laravel", "Node.js", "MySQL", "Redis", "REST & WebSocket APIs"] },
  { title: "Delivery", items: ["Cloudflare Workers", "Docker", "GitHub Actions CI/CD", "Linux", "Lighthouse gates"] },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: `${site.url}/` },
    {
      "@type": "Person",
      "@id": personId,
      name: site.name,
      jobTitle: site.headline,
      url: `${site.url}/`,
      sameAs: [site.github, site.linkedin],
      knowsAbout: ["WordPress", "PHP", "React", "Next.js", "Laravel", "Cloudflare"],
    },
  ],
};

const ext = "inline-flex min-h-11 items-center gap-1 font-medium text-muted underline-offset-4 hover:text-text hover:underline";

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <section aria-labelledby="hero-title" className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1120px] px-4">
          <div className="max-w-[680px]">
            <p className="font-mono text-sm text-muted">WordPress · PHP · React · Real-time data</p>
            <h1 id="hero-title" className="mt-3 text-[clamp(2.25rem,5vw,3.25rem)] font-bold">
              {site.name}
            </h1>
            <p className="mt-3 text-xl font-medium text-accent sm:text-2xl">{site.headline}</p>
            <p className="mt-5 text-lg text-muted">
              3+ years building fast, secure WordPress sites: custom plugins and block themes, WooCommerce,
              React/Next.js, Laravel APIs, real-time data dashboards, Cloudflare and CI/CD.
            </p>
            <p className="mt-8 flex flex-wrap gap-3">
              <Link href="/#projects" className={buttonClass.primary}>
                View projects <span aria-hidden="true">▸</span>
              </Link>
              <Link href="/#contact" className={buttonClass.secondary}>
                Say hello
              </Link>
            </p>
            <p className="mt-4 flex gap-5 text-sm">
              <ExternalLink href={site.github} className={ext}>
                GitHub
              </ExternalLink>
              <ExternalLink href={site.linkedin} className={ext}>
                LinkedIn
              </ExternalLink>
            </p>
          </div>
        </div>
      </section>

      <Section id="projects" title="Projects" className="border-t border-border">
        <FeaturedProject p={featured} />
        <ul className="mt-6 grid gap-6 lg:grid-cols-3">
          {others.map((p) => (
            <li key={p.slug}>
              <ProjectCard p={p} />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="skills" title="Skills" className="border-t border-border">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((g) => (
            <div key={g.title}>
              <h3 className="font-semibold">{g.title}</h3>
              <ul className="mt-3 space-y-1.5 text-muted">
                {g.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="about" title="About" className="border-t border-border">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,68ch)_1fr]">
          <div className="space-y-4 text-muted">
            <p>
              I take websites from design to launch, and then keep them fast, secure and running for years.
            </p>
            <p>
              For 3+ years I&apos;ve worked on the whole life of WordPress and PHP sites: turning designs into custom
              themes and Gutenberg blocks, building the plugins and API integrations behind them, launching on
              Cloudflare and AWS, and then owning the maintenance: updates, backups, hosting moves, SSL, security
              hardening and speed.
            </p>
            <p>
              Beyond WordPress I build with React, Next.js, Laravel and Flutter, and I lead day-to-day WordPress
              delivery for a small team: planning, code reviews and QA.
            </p>
          </div>
          <div>
            <h3 className="font-semibold">How I work</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
              <li>Performance from day one, not as a clean-up job at the end.</li>
              <li>Simple solutions: the best code is the code you didn&apos;t need to write.</li>
              <li>AI tools to move faster, with a human review of every change.</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section id="contact" title="Say hello" className="border-t border-border">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,640px)_1fr]">
          <div>
            <p className="mb-6 max-w-[68ch] text-muted">
              Questions about a project, a collaboration idea, or something you saw here — send a note.
            </p>
            <ContactForm />
          </div>
          <p className="text-muted">
            Or find me on{" "}
            <a className="font-medium text-accent underline underline-offset-4" href={site.github}>
              GitHub
            </a>{" "}
            and{" "}
            <a className="font-medium text-accent underline underline-offset-4" href={site.linkedin}>
              LinkedIn
            </a>
            .
          </p>
        </div>
      </Section>
    </>
  );
}
