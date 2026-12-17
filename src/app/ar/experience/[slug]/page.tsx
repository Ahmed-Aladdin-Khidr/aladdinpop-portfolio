import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { arabicExperience } from "@/data/ar/experience";
import { arabicDomains } from "@/data/ar/domains";
import { languageAlternates } from "@/lib/i18n/routing";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return arabicExperience.map((e) => ({ slug: e.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug,
    e = arabicExperience.find((e) => e.slug === slug);
  return e
    ? {
        title: e.title,
        description: e.summary,
        alternates: {
          canonical: `/ar/experience/${slug}/`,
          languages: languageAlternates(`/experience/${slug}/`),
        },
      }
    : {};
}
export default async function Experience({ params }: Props) {
  const slug = (await params).slug,
    e = arabicExperience.find((e) => e.slug === slug);
  if (!e) notFound();
  return (
    <>
      <PageHero kicker="خبرة مهنية" title={e.title} lead={e.summary} />
      <section className="au-sec">
        <div className="au-wrap">
          <p>{e.context}</p>
          <h2 className="au-sep">العمل الذي قدمته</h2>
          <ul className="pf-list">
            {e.work.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
          <p>
            هذه خلاصة عامة للخبرة الإنتاجية. تبقى أسماء العملاء والتفاصيل
            المشمولة بالسرية خارج المحفظة العامة.
          </p>
          <h2 className="au-sep">كيف أساعدك الآن</h2>
          <p>{e.now}</p>
          <h2 className="au-sep">مجالات مرتبطة</h2>
          <ul className="pf-list">
            {e.domainSlugs.map((id) => (
              <li key={id}>
                <Link href={`/ar/domains/${id}/`}>
                  {arabicDomains.find((d) => d.slug === id)?.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link className="au-btn" href="/ar/contact/">
            ناقش متطلباتك
          </Link>
        </div>
      </section>
    </>
  );
}
