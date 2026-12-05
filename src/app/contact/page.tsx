import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send a question or collaboration note to Ahmed Aladdin.",
  alternates: { canonical: "/contact/" },
  openGraph: { url: "/contact/", title: `Contact · ${site.name}`, description: "Send a question or collaboration note to Ahmed Aladdin.", images: [{ url: "/opengraph-image", width: 1200, height: 627 }] },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1120px] px-4 py-16 sm:py-24">
      <div className="max-w-[640px]">
        <h1 className="text-[clamp(2.25rem,5vw,3.25rem)] font-bold">Say hello</h1>
        <p className="mb-8 mt-4 text-muted">
          Questions about a project, a collaboration idea, or something you saw here — send a note. Or find me on{" "}
          <a className="font-medium text-accent underline underline-offset-4" href={site.github}>
            GitHub
          </a>{" "}
          and{" "}
          <a className="font-medium text-accent underline underline-offset-4" href={site.linkedin}>
            LinkedIn
          </a>
          .
        </p>
        <ContactForm />
      </div>
    </div>
  );
}
