import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { arabicServicePages, arabicServiceCards } from "@/data/ar/services";
import { languageAlternates } from "@/lib/i18n/routing";
export const metadata: Metadata = {
  title: "الخدمات",
  description:
    "تطوير WordPress وحلول الويب وFlutter، مع تحسين الأداء والأمان والتكاملات حسب نطاق واضح.",
  alternates: {
    canonical: "/ar/services/",
    languages: languageAlternates("/services/"),
  },
};
export default function Services() {
  return (
    <>
      <PageHero
        kicker="الخدمات"
        title="حلول مناسبة للعمل وطريقة استخدامه"
        lead="خبرة WordPress فعلية، وحلول ويب وتطبيقات Flutter، مع اتفاق واضح على النطاق والاختبارات والتسليم."
      />
      <section className="au-sec">
        <div className="au-wrap">
          <div className="au-grid pf-services">
            {arabicServiceCards.map((s) => (
              <article className="au-card" key={s.title}>
                <h2>{s.title}</h2>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
          <h2 className="au-sep">تفاصيل الخدمة</h2>
          <div className="au-grid">
            {arabicServicePages.map((s) => (
              <article className="au-card" key={s.slug}>
                <h3>
                  <Link href={`/ar/services/${s.slug}/`}>{s.title}</Link>
                </h3>
                <p>{s.description}</p>
              </article>
            ))}
          </div>
          <p>
            أعمل عن بعد من مصر، وأرحب باستفسارات من الولايات المتحدة وبريطانيا
            وأوروبا ومصر والخليج. يتحدد السعر والموعد والنطاق بعد فهم المتطلبات،
            لا وفق اسم البلد.
          </p>
          <Link className="au-btn" href="/ar/contact/">
            ناقش متطلباتك
          </Link>
        </div>
      </section>
    </>
  );
}
