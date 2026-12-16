import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { arabicServicePages } from "@/data/ar/services";
import { languageAlternates } from "@/lib/i18n/routing";
import { JsonLd } from "@/components/JsonLd";
import { site, personId } from "@/lib/site";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return arabicServicePages.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug,
    s = arabicServicePages.find((s) => s.slug === slug);
  return s
    ? {
        title: s.title,
        description: s.description,
        alternates: {
          canonical: `/ar/services/${slug}/`,
          languages: languageAlternates(`/services/${slug}/`),
        },
      }
    : {};
}
export default async function Service({ params }: Props) {
  const slug = (await params).slug,
    s = arabicServicePages.find((s) => s.slug === slug);
  if (!s) notFound();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          inLanguage: "ar",
          name: s.title,
          description: s.description,
          url: site.url + `/ar/services/${slug}/`,
          provider: { "@id": personId },
        }}
      />
      <PageHero kicker="الخدمات" title={s.title} lead={s.description} />
      <section className="au-sec">
        <div className="au-wrap">
          <p>{s.intro}</p>
          <h2 className="au-sep">نطاق العمل</h2>
          <ul className="pf-list">
            {s.work.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <h2 className="au-sep">التسليم وحدوده</h2>
          <p>{s.outcomes}</p>
          {s.details?.map((d) => (
            <section className="pf-block" key={d.title}>
              <h2 className="au-sep">{d.title}</h2>
              <p>{d.text}</p>
            </section>
          ))}
          {s.proof && (
            <section className="pf-block">
              <h2 className="au-sep">أمثلة من أعمالي</h2>
              <ul className="pf-list">
                {s.proof.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/ar/projects/${p.slug}/`}>{p.label}</Link> —{" "}
                    {p.note}
                  </li>
                ))}
              </ul>
            </section>
          )}
          <p>
            <Link href={`/ar/projects/${s.project}/`}>
              استكشف دليل التنفيذ: {s.projectName}
            </Link>
          </p>
          <h2 className="au-sep">لنبدأ بالمتطلبات</h2>
          <p>{s.contact}</p>
          <Link className="au-btn" href="/ar/contact/">
            تواصل بشأن هذه الخدمة
          </Link>
        </div>
      </section>
    </>
  );
}
