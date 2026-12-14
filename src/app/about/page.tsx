import { CvDownload } from "@/components/CvDownload";
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { aiTools, personId, site, social } from "@/lib/site";

const description = "Ahmed Aladdin: WordPress, full-stack and Flutter developer. Former Full Stack Engineer at Zimozi (Nov 2023–Dec 2026), previously WordPress Developer at Codzilla.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about/" },
  ...social("/about/", `About · ${site.name}`, description, site.ogImage.url, site.ogImage.alt, "profile", { width: 460, height: 460 }),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  primaryImageOfPage: { "@type": "ImageObject", url: `${site.url}${site.ogImage.url}`, width: 460, height: 460 },
  url: `${site.url}/about/`,
  mainEntity: { "@type": "Person", "@id": personId, name: site.name, jobTitle: site.headline, description: "Former Full Stack Engineer at Zimozi Solutions Pte. Ltd. (November 2023–December 2026), following an earlier WordPress Developer role at Codzilla (2022–2023).", image: `${site.url}/img/ahmed-460.webp`, sameAs: [site.github, site.linkedin] },
};

export default function About() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero kicker="About" title={<>About <span className="au-gt">Ahmed Aladdin</span></>} />
      <section className="au-sec" aria-label="About Ahmed">
        <div className="au-wrap pf-about pf-about--light">
          <figure className="au-portrait">
            <img src="/img/ahmed-460.webp" width={220} height={220} alt="Ahmed Aladdin" />
          </figure>
          <div className="pf-prose">
            <h2 className="au-sep">Hi, I&apos;m Ahmed</h2>
            <p>
              I&apos;m a WordPress, full-stack and Flutter developer. My strongest production experience is WordPress: custom themes and
              plugins, WooCommerce stores, multisite and WPML setups, and the slow, careful part that keeps live sites fast,
              secure and up to date.
            </p>
            <p>
              My most recent employment was as a Full Stack Engineer at Zimozi Solutions Pte. Ltd., from November 2023
              to December 2026, with a main focus on WordPress. Before that, I worked as a WordPress Developer at
              Codzilla from 2022 to 2023. Both are former roles. I am open to new roles and projects.
            </p>
            <p>
              I also build full-stack web solutions and Flutter apps for mobile and desktop. The case studies show the
              implementation and release status of each personal project, separately from my broader development capabilities.
            </p>
            <section aria-labelledby="career-history">
              <h2 id="career-history" className="au-sep">Professional experience</h2>
              <h3>Zimozi Solutions Pte. Ltd. — most recent former role</h3>
              <p><strong>Full Stack Engineer · November 2023–December 2026</strong></p>
              <p>
                Worked remotely with teams in Singapore and India, with a main focus on production WordPress delivery.
                My work included custom development, integrations, maintenance, performance and security,
                alongside delivery planning, code reviews and QA.
              </p>
              <h3>Codzilla — earlier experience</h3>
              <p><strong>WordPress Developer · 2022–2023</strong></p>
              <p>
                Built property websites, custom learning-management functionality and WordPress themes for small businesses.
              </p>
            </section>
            <p>
              I&apos;ve worked on many live production projects. NDA-covered names and private implementation details stay
              confidential. This public portfolio showcases my own projects, products and work I can share.
            </p>
            <p>
              I build with {aiTools.slice(0, -1).join(", ")} and {aiTools.at(-1)}. They
              write a lot of first drafts; I decide the design of the code, review every change, and keep tests, CI and a QA
              scan between the idea and the live site.
            </p>
            <p>
              The case studies link to public source code and to a live site where one is available. Work in progress is
              labeled, and recorded results belong to the project where they were measured.
            </p>
            <p className="pf-cta">
              <CvDownload placement="about" className="au-btn au-btn--ghost is-light" />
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
