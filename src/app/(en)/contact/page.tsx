import {languageAlternates} from "@/lib/i18n/routing";
import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { site, social } from "@/lib/site";

const description = "Discuss a WordPress website, full-stack web solution or Flutter mobile or desktop app with Ahmed Aladdin.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact/", languages: languageAlternates("/contact/") },
  ...social("/contact/", `Contact · ${site.name}`, description, site.ogImage.url, site.ogImage.alt, "website", { width: site.ogImage.width, height: site.ogImage.height }),
};

export default function ContactPage() {
  return (
    <>
      <PageHero kicker="Contact" title={<>Get <span className="au-gt">in touch</span></>} lead="Tell me about your WordPress website, web solution or Flutter mobile or desktop app. I reply by e-mail." />
      <section className="au-sec" aria-label="Contact form">
        <div className="au-wrap pf-contact">
          <ContactForm />
          <aside className="pf-contact-side">
            <h2 className="au-sep">Or find me on</h2>
            <p><a href={site.linkedin} data-cta="contact linkedin">LinkedIn</a></p>
            <p><a href={site.github} data-cta="contact github">GitHub</a></p>
          </aside>
        </div>
      </section>
    </>
  );
}
