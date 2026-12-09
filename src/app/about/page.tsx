import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { aiTools, personId, site, social } from "@/lib/site";

const description = "About Ahmed Aladdin: WordPress and full-stack developer who builds with AI tools and ships every project live with its code public.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about/" },
  ...social("/about/", `About · ${site.name}`, description, "/og/page-about.jpg", "Ahmed Aladdin", "profile"),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${site.url}/about/`,
  mainEntity: { "@type": "Person", "@id": personId, name: site.name, jobTitle: site.headline, image: `${site.url}/img/ahmed-460.webp`, sameAs: [site.github, site.linkedin] },
};

export default function About() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero kicker="About" title={<>The engineer <span className="au-gt">who rubbed the lamp</span></>} />
      <section className="au-sec" aria-label="About Ahmed">
        <div className="au-wrap pf-about pf-about--light">
          <figure className="au-portrait">
            <img src="/img/ahmed-460.webp" width={220} height={220} alt="Ahmed Aladdin" />
          </figure>
          <div className="pf-prose">
            <h2 className="au-sep">Hi, I&apos;m Ahmed</h2>
            <p>
              I&apos;m a WordPress and full-stack developer. Most of my work is WordPress in production: custom themes and
              plugins, WooCommerce stores, multisite and WPML setups, and the slow, careful part that keeps live sites fast,
              secure and up to date.
            </p>
            <p>
              Like Aladdin with his lamp, I found AI. I build with {aiTools.slice(0, -1).join(", ")} and {aiTools.at(-1)}. They
              write a lot of first drafts; I decide the design of the code, review every change, and keep tests, CI and a QA
              scan between the idea and the live site.
            </p>
            <p>
              Everything on this site is real: each project runs on its own aladdinpop.com subdomain and its source is on
              GitHub. No invented numbers; where a result is shown, it was measured.
            </p>
            <p className="pf-cta">
              <a className="au-btn" href={site.linkedin} data-cta="about linkedin">LinkedIn</a>
              <a className="au-btn au-btn--ghost is-light" href={site.github} data-cta="about github">GitHub</a>
              <Link className="au-btn au-btn--ghost is-light" href="/contact/" data-cta="about contact">Contact</Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
