import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { arabicArticles } from "@/data/ar/articles";
import { languageAlternates } from "@/lib/i18n/routing";
export const metadata: Metadata = {
  title: "المدونة",
  description: "ملاحظات عملية عن تطوير WordPress والأداء والتحقق من التغييرات.",
  alternates: {
    canonical: "/ar/blog/",
    languages: languageAlternates("/blog/"),
  },
};
export default function Blog() {
  return (
    <>
      <PageHero
        kicker="المدونة"
        title="من التنفيذ إلى الدرس"
        lead="خبرات عامة يمكن مشاركتها، مع فصل ما تم فعله عن الإرشادات المقترحة."
      />
      <section className="au-sec">
        <div className="au-wrap au-grid">
          {arabicArticles.map((a) => (
            <article className="au-card" key={a.slug}>
              <img
                src={a.image}
                width="1200"
                height="630"
                alt="رسم توضيحي لتشخيص أداء WordPress"
              />
              <h2>
                <Link href={`/ar/blog/${a.slug}/`}>{a.title}</Link>
              </h2>
              <p>{a.description}</p>
              <Link className="au-btn" href={`/ar/blog/${a.slug}/`}>
                اقرأ المقال
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
