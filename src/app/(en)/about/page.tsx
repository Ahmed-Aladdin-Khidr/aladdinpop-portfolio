import {languageAlternates} from "@/lib/i18n/routing";
import { CvDownload } from "@/components/CvDownload";
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { aiTools, personId, site, social } from "@/lib/site";

const description = "Ahmed Aladdin Khidr: software engineer across full-stack web, Flutter and WordPress. Former Full Stack Engineer at Zimozi (Nov 2023–Dec 2026), previously WordPress Developer at Codzilla.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about/", languages: languageAlternates("/about/") },
  ...social("/about/", `About · ${site.name}`, description, site.ogImage.url, site.ogImage.alt, "profile", { width: site.ogImage.width, height: site.ogImage.height }),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  primaryImageOfPage: { "@type": "ImageObject", url: `${site.url}${site.ogImage.url}`, width: site.ogImage.width, height: site.ogImage.height },
  url: `${site.url}/about/`,
  mainEntity: { "@type": "Person", "@id": personId, name: site.fullName, alternateName: site.name, jobTitle: site.headline, description: "Former Full Stack Engineer at Zimozi Solutions Pte. Ltd. (November 2023–December 2026), following an earlier WordPress Developer role at Codzilla (2022–2023).", image: `${site.url}/img/ahmed-460.webp`, sameAs: [site.github, site.linkedin] },
};

export default function About() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero kicker="About" title={<>About <span className="au-gt">Ahmed Aladdin Khidr</span></>} />
      <section className="au-sec" aria-label="About Ahmed">
        <div className="au-wrap pf-about pf-about--light">
          <figure className="au-portrait">
            <img src="/img/ahmed-460.webp" width={220} height={220} alt="Ahmed Aladdin" />
          </figure>
          <div className="pf-prose">
            <h2 className="au-sep">Hi, I&apos;m Ahmed</h2>
            <p>
              Ahmed Aladdin Khidr, also known professionally as Ahmed Aladdin, is an Egypt-based software engineer.
              He builds and improves business websites, WooCommerce stores, custom themes and plugins, and web integrations.
              His broader capabilities include full-stack web development and Flutter applications. His portfolio at aladdinpop.com
              brings together his professional background, owned projects and public technical work.
            </p>
            <p>
              My production background is strongest in WordPress engineering, including custom development and integrations.
              I previously worked as a Full Stack Engineer at Zimozi Solutions Pte. Ltd. from November 2023 to December 2026,
              following an earlier WordPress Developer role at Codzilla. Both are former roles. Some production work is confidential, so I share general
              responsibilities alongside my own projects and public code. Each public project explains its purpose, my contribution
              and its current status.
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
            <p>
              Need a business website, a WooCommerce store, or custom WordPress functionality? I can help you build a site
              you can manage, connect it to your workflow, or improve an existing implementation. Explore my work, then send
              your website link, the problem you need solved and your target timeline through my <Link href="/contact/">contact page</Link>.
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
