import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { arabicDomains } from "@/data/ar/domains";
import { languageAlternates } from "@/lib/i18n/routing";
export const metadata: Metadata = {
  title: "حلول حسب المجال",
  description:
    "مواقع وتطبيقات للعيادات والتجارة والتعليم والعقارات والبيانات والمجتمعات، بخبرة وأمثلة واضحة.",
  alternates: {
    canonical: "/ar/domains/",
    languages: languageAlternates("/domains/"),
  },
};
export default function Domains() {
  return (
    <>
      <PageHero
        kicker="المجالات"
        title="ابدأ بالمشكلة التي تريد حلها"
        lead="استكشف ما يمكن بناؤه لمجالك، مع أمثلة مملوكة وخبرة مهنية موصوفة دون تفاصيل سرية."
      />
      <section className="au-sec">
        <div className="au-wrap au-grid">
          {arabicDomains.map((d) => (
            <article className="au-card" key={d.slug}>
              <h2>
                <Link href={`/ar/domains/${d.slug}/`}>{d.name}</Link>
              </h2>
              <p>{d.description}</p>
              <Link className="au-btn" href={`/ar/domains/${d.slug}/`}>
                استكشف الحلول
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
