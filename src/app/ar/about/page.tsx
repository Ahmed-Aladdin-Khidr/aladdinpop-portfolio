import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { CvDownload } from "@/components/CvDownload";
import { site, aiTools } from "@/lib/site";
import { languageAlternates } from "@/lib/i18n/routing";
export const metadata: Metadata = {
  title: "نبذة عن أحمد علاء الدين خضر",
  description:
    "مهندس برمجيات من مصر: ويب متكامل وتطبيقات Flutter وWordPress. خبرة مهنية ومشاريع مملوكة وكود عام يمكن استكشافه.",
  alternates: {
    canonical: "/ar/about/",
    languages: languageAlternates("/about/"),
  },
};
export default function About() {
  return (
    <>
      <PageHero
        kicker="نبذة عني"
        title="أحمد علاء الدين خضر"
        lead="مهندس برمجيات: حلول ويب متكاملة وتطبيقات Flutter وWordPress، أعمل عن بُعد من مصر."
      />
      <section className="au-sec">
        <div className="au-wrap pf-about pf-about--light">
          <figure className="au-portrait">
            <img
              src="/img/ahmed-460.webp"
              width="460"
              height="460"
              alt="أحمد علاء الدين خضر"
            />
          </figure>
          <div className="pf-prose">
            <p>
              أستخدم أيضًا اسم Ahmed Aladdin. يجمع هذا الموقع خبرتي المهنية
              ومشاريعي المملوكة وأعمالي التقنية العامة.
            </p>
            <p>
              خبرتي العملية الأقوى في هندسة WordPress، بما يشمل التطوير المخصص
              والتكاملات. عملت سابقًا مهندس Full Stack في Zimozi Solutions Pte.
              Ltd. من نوفمبر 2023 إلى ديسمبر 2026، وقبلها مطوّر WordPress في
              Codzilla. كلاهما دور سابق.
            </p>
            <h2 className="au-sep">الخبرة المهنية</h2>
            <h3>Zimozi Solutions Pte. Ltd.</h3>
            <p>
              مهندس Full Stack · نوفمبر 2023–ديسمبر 2026. عملت عن بُعد مع فرق في
              سنغافورة والهند، بتركيز على WordPress الفعلي والتطوير والتكاملات
              والصيانة والأداء والأمان، إلى جانب التخطيط ومراجعة الكود وضمان
              الجودة.
            </p>
            <h3>Codzilla</h3>
            <p>
              مطوّر WordPress · 2022–2023. طوّرت مواقع عقارية ووظائف مخصصة لإدارة
              التعلم وقوالب WordPress لشركات صغيرة.
            </p>
            <p>
              عملت على مشاريع إنتاجية كثيرة. تبقى أسماء الأعمال المشمولة
              باتفاقيات سرية وتفاصيل تنفيذها الخاصة سرية. أعرض هنا ما أملكه وما
              يمكنني مشاركته، دون اختلاق أسماء عملاء أو نتائج.
            </p>
            <p>
              أستخدم <bdi>{aiTools.join("، ")}</bdi> لدعم التطوير. أختار بنية
              الكود وأراجع التغييرات، مع اختبارات وفحوص CI ومراجعة رحلات
              الاستخدام قبل الإصدار.
            </p>
            <p>
              توضح دراسات الحالة الغرض من المشروع ومساهمتي وحالته الحالية، وتربط
              بالمصدر والعرض المباشر حين يتوفر. النتائج المقاسة تخص المشروع
              وظروف اختباره.
            </p>
            <p>
              إذا كنت تحتاج إلى موقع أعمال أو متجر WooCommerce أو وظيفة
              WordPress مخصصة أو تطبيق ويب وFlutter، أرسل رابط موقعك والمشكلة
              والموعد المستهدف عبر صفحة التواصل. نحدد النطاق قبل التنفيذ.
            </p>
            <p className="pf-cta">
              <CvDownload
                placement="about"
                locale="ar"
                className="au-btn au-btn--ghost is-light"
              />
              <a className="au-btn" href={site.linkedin}>
                LinkedIn
              </a>
              <a className="au-btn au-btn--ghost is-light" href={site.github}>
                GitHub
              </a>
              <Link className="au-btn" href="/ar/contact/">
                تواصل معي
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
