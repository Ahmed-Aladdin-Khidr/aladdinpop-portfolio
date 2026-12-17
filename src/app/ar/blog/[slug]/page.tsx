import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { arabicArticles } from "@/data/ar/articles";
import { languageAlternates } from "@/lib/i18n/routing";
import { JsonLd } from "@/components/JsonLd";
import { site, personId } from "@/lib/site";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return arabicArticles.map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug,
    a = arabicArticles.find((a) => a.slug === slug);
  return a
    ? {
        title: a.seoTitle,
        description: a.description,
        alternates: {
          canonical: `/ar/blog/${a.slug}/`,
          languages: languageAlternates(`/blog/${a.slug}/`),
        },
        openGraph: { type: "article", locale: "ar", images: [a.ogImage] },
      }
    : {};
}
export default async function Article({ params }: Props) {
  const slug = (await params).slug,
    a = arabicArticles.find((a) => a.slug === slug);
  if (!a) notFound();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          inLanguage: "ar",
          headline: a.title,
          datePublished: a.date,
          author: { "@id": personId },
          url: site.url + `/ar/blog/${a.slug}/`,
        }}
      />
      <PageHero kicker="مقال تقني" title={a.title} lead={a.description} />
      <article className="au-sec">
        <div className="au-wrap">
          <time dateTime={a.date}>
            {new Intl.DateTimeFormat("ar", {
              day: "numeric",
              month: "long",
              year: "numeric",
              timeZone: "UTC",
            }).format(new Date(a.date + "T00:00:00Z"))}
          </time>
          {a.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {a.sections.map((s) => (
            <section className="pf-block" key={s.id} aria-labelledby={s.id}>
              <h2 id={s.id} className="au-sep">
                {s.title}
              </h2>
              {s.paragraphs?.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {s.list && (
                <ul className="pf-list">
                  {s.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <h2>اقرأ أيضًا</h2>
          <ul className="pf-list">
            {a.related.map((r) => (
              <li key={r.href}>
                <a href={r.href}>{r.label}</a> — {r.note}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </>
  );
}
