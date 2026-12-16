import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getProject, liveUrl } from "@/data/projects";
import { arabicProject } from "@/data/ar/projects";
import { PageHero } from "@/components/PageHero";
import { Mockup } from "@/components/ProjectCard";
import { JsonLd } from "@/components/JsonLd";
import { site, personId } from "@/lib/site";
import { languageAlternates } from "@/lib/i18n/routing";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const source = getProject((await params).slug);
  if (!source?.caseStudy) return {};
  const p = arabicProject(source),
    path = `/projects/${p.slug}/`;
  return {
    title: p.caseStudy!.seoTitle,
    description: p.caseStudy!.seoDescription,
    alternates: {
      canonical: "/ar" + path,
      languages: languageAlternates(path),
    },
    openGraph: {
      locale: "ar",
      url: "/ar" + path,
      title: p.caseStudy!.seoTitle,
      description: p.caseStudy!.seoDescription,
      images: [p.ogImage || "/og/brand-v2.jpg"],
    },
  };
}
export default async function Project({ params }: Props) {
  const source = getProject((await params).slug);
  if (!source?.caseStudy) notFound();
  const p = arabicProject(source),
    cs = p.caseStudy!,
    live = liveUrl(p);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          inLanguage: "ar",
          name: p.name,
          description: cs.seoDescription,
          url: site.url + `/ar/projects/${p.slug}/`,
          codeRepository: p.repo,
          author: { "@id": personId },
        }}
      />
      <PageHero kicker={p.type} title={p.name} lead={cs.summary}>
        <p>
          {cs.year}
          {p.status ? " · " + p.status : ""}
        </p>
      </PageHero>
      <section className="au-sec">
        <div className="au-wrap">
          <Mockup p={p} eager locale="ar" />
          <p>{p.blurb}</p>
          {p.demoNote && <p className="pf-domain-intro">{p.demoNote}</p>}
          <ul className="au-tags" aria-label="التقنيات">
            {p.stack.map((s) => (
              <li key={s}>
                <bdi>{s}</bdi>
              </li>
            ))}
          </ul>
          {[
            { title: "المشكلة", items: cs.problem },
            { title: "ما تم بناؤه", items: cs.built },
            { title: "قرارات التنفيذ", items: cs.decisions },
            { title: "النتائج وحدودها", items: cs.results },
          ].map((block, i) => (
            <section
              className="pf-block"
              key={block.title}
              aria-labelledby={`project-section-${i}`}
            >
              <h2 className="au-sep" id={`project-section-${i}`}>
                {block.title}
              </h2>
              <ul className="pf-list">
                {block.items.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </section>
          ))}
          {cs.screenshots?.map((image) => (
            <figure key={image.src}>
              <img
                src={image.src}
                width={image.width}
                height={image.height}
                alt={image.alt}
                loading="lazy"
                style={{ maxWidth: "100%", height: "auto" }}
              />
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
          <div className="pf-cta">
            {live && (
              <a className="au-btn" href={live}>
                افتح الموقع
              </a>
            )}
            <a className="au-btn au-btn--ghost" href={p.repo}>
              المصدر على GitHub
            </a>
            <Link className="au-btn au-btn--ghost" href="/ar/contact/">
              ناقش مشروعًا مشابهًا
            </Link>
          </div>
          {p.additionalLinks && (
            <>
              <h2 className="au-sep">استخدم المشروع</h2>
              <ul className="pf-list">
                {p.additionalLinks.map((link) => (
                  <li key={link.url}>
                    <a href={link.url}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </>
          )}
          {p.additionalRepos && (
            <>
              <h2 className="au-sep">مستودعات المصدر</h2>
              <ul className="pf-list">
                {p.additionalRepos.map((link) => (
                  <li key={link.url}>
                    <a href={link.url}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </>
          )}
          <Link href="/ar/projects/">العودة إلى المشاريع</Link>
        </div>
      </section>
    </>
  );
}
