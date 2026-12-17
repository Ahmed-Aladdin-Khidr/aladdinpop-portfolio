import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { DomainShowcase } from "@/components/DomainShowcase";
import { mainProjects, getProject } from "@/data/projects";
import { arabicProject } from "@/data/ar/projects";
import { arabicDomains } from "@/data/ar/domains";
import { arabicServiceCards } from "@/data/ar/services";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { languageAlternates } from "@/lib/i18n/routing";
import { site, personId } from "@/lib/site";
export const metadata: Metadata = {
  alternates: { canonical: "/ar/", languages: languageAlternates("/") },
};
export default function ArabicHome() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          inLanguage: "ar",
          url: site.url + "/ar/",
          mainEntity: {
            "@type": "Person",
            "@id": personId,
            name: "أحمد علاء الدين خضر",
            alternateName: site.fullName,
            url: site.url + "/",
            sameAs: [site.github, site.linkedin],
          },
        }}
      />
      <Hero locale="ar" />
      <section className="au-sec pf-domain-section" aria-labelledby="domains-h">
        <div className="au-wrap">
          <div className="au-sec-title">
            <h2 id="domains-h">حلول حسب المجال</h2>
            <p>
              استكشف ما يمكن بناؤه لمجالك، مع مشاريع أملكها ونظرة موجزة على
              خبرتي ذات الصلة.
            </p>
          </div>
          <DomainShowcase
            locale="ar"
            slides={arabicDomains.map((d, i) => ({
              slug: d.slug,
              name: d.name,
              headline: d.title,
              description: d.description,
              image: [
                "/project-images/bookwell-clinic-platform-ar-1200.webp",
                "/mockups/market-pulse-800.webp",
                "/mockups/bloom-800.webp",
                "/domain-scenes/education.svg",
                "/domain-scenes/property.svg",
                "/project-images/social-network.webp",
              ][i],
              imageAlt: d.name,
              imageLabel:
                i === 3 || i === 4
                  ? "رسم توضيحي للقدرات، مع خبرة مهنية موصوفة دون تفاصيل سرية"
                  : "مشروع أملكه؛ راجع دراسة الحالة لمعرفة النطاق وحالة الإصدار",
              examples: d.projectSlugs.map((slug) => ({
                name: getProject(slug)?.name || slug,
                href: `/ar/projects/${slug}/`,
              })),
            }))}
          />
        </div>
      </section>
      <section
        id="projects"
        className="au-sec au-arch"
        aria-labelledby="projects-h"
      >
        <div className="au-wrap">
          <div className="au-sec-title">
            <div className="au-orn">
              <i />
            </div>
            <h2 id="projects-h">مشاريع مختارة</h2>
            <p>
              مجموعة من مشاريعي الخاصة، مع دراسات حالة وكود عام وحالة إصدار
              واضحة.
            </p>
          </div>
          <div className="au-grid pf-projects" data-qa-group>
            {mainProjects.map((p) => (
              <ProjectCard key={p.slug} p={arabicProject(p)} locale="ar" />
            ))}
          </div>
          <p className="pf-cta">
            <Link className="au-btn au-btn--ghost" href="/ar/projects/">
              كل المشاريع
            </Link>
          </p>
        </div>
      </section>
      <section
        id="services"
        className="au-sec au-sec--sand au-arch"
        aria-labelledby="services-h"
      >
        <div className="au-wrap">
          <div className="au-sec-title">
            <div className="au-orn">
              <i />
            </div>
            <h2 id="services-h">الخدمات</h2>
            <p>
              مواقع WordPress وحلول ويب متكاملة وتطبيقات Flutter للهاتف وسطح
              المكتب، مع أدوات ذكاء اصطناعي تدعم التنفيذ.
            </p>
          </div>
          <div className="au-grid pf-services" data-qa-group>
            {arabicServiceCards.map((s) => (
              <article className="au-card" key={s.title} data-qa-card>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
          <p className="pf-center">
            <Link
              className="au-btn au-btn--ghost is-light"
              href="/ar/services/"
            >
              كل الخدمات
            </Link>
          </p>
        </div>
      </section>
      <section
        className="au-sec au-sec--night au-arch"
        aria-labelledby="about-h"
      >
        <div className="au-wrap pf-about">
          <figure className="au-portrait">
            <img
              src="/img/ahmed-240.webp"
              srcSet="/img/ahmed-240.webp 240w, /img/ahmed-460.webp 460w"
              sizes="220px"
              width={220}
              height={220}
              alt="أحمد علاء الدين"
              loading="lazy"
            />
          </figure>
          <div>
            <h2 id="about-h" className="au-sep">
              نبذة عني
            </h2>
            <p>
              أقوى خبراتي الإنتاجية في WordPress: القوالب والإضافات المخصصة
              وWooCommerce وMultisite وWPML والأداء والأمان. أطور أيضًا حلول ويب
              متكاملة وتطبيقات Flutter. تدعم أدوات الذكاء الاصطناعي العمل،
              وأراجع التغييرات وأختبرها.
            </p>
            <p>
              عملت على مشاريع إنتاجية عديدة. تعرض هذه المحفظة مشاريعي ومنتجاتي
              وما يمكنني مشاركته؛ تبقى الأسماء والتفاصيل المشمولة باتفاقيات
              السرية خاصة.
            </p>
            <p className="pf-cta">
              <Link className="au-btn" href="/ar/about/">
                المزيد عني
              </Link>
              <a className="au-btn au-btn--ghost" href={site.linkedin}>
                LinkedIn
              </a>
              <a className="au-btn au-btn--ghost" href={site.github}>
                GitHub
              </a>
            </p>
          </div>
        </div>
      </section>
      <section className="au-sec au-arch" aria-labelledby="contact-h">
        <div className="au-wrap pf-center">
          <div className="au-sec-title">
            <div className="au-orn">
              <i />
            </div>
            <h2 id="contact-h">تواصل معي</h2>
            <p>
              تحتاج إلى موقع WordPress أو حل ويب أو تطبيق Flutter؟ أرسل وصفًا
              موجزًا وسأرد عبر البريد الإلكتروني.
            </p>
          </div>
          <Link className="au-btn" href="/ar/contact/">
            ناقش مشروعك
          </Link>
        </div>
      </section>
    </>
  );
}
