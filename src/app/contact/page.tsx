import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { site, social } from "@/lib/site";

const description = "Send Ahmed Aladdin a note about a WordPress build, speed or security work, or a project on this site.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact/" },
  ...social("/contact/", `Contact · ${site.name}`, description, "/og/page-contact.jpg", "Contact Ahmed Aladdin"),
};

export default function ContactPage() {
  return (
    <>
      <PageHero kicker="Contact" title={<>Rub the lamp, <span className="au-gt">send a wish</span></>} lead="A site to build, speed up or secure, or a question about a project here. I reply by e-mail." />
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
