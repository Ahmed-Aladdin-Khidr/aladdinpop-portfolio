import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { arabicDomains } from "@/data/ar/domains";
import { arabicExperience } from "@/data/ar/experience";
import { arabicProject } from "@/data/ar/projects";
import { getProject } from "@/data/projects";
import { languageAlternates } from "@/lib/i18n/routing";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return arabicDomains.map((d) => ({ slug: d.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug,
    d = arabicDomains.find((d) => d.slug === slug);
  return d
    ? {
        title: d.title,
        description: d.description,
        alternates: {
          canonical: `/ar/domains/${slug}/`,
          languages: languageAlternates(`/domains/${slug}/`),
        },
      }
    : {};
}
export default async function Domain({ params }: Props) {
  const slug = (await params).slug,
    d = arabicDomains.find((d) => d.slug === slug);
  if (!d) notFound();
  const notes = arabicExperience.filter((e) => e.domainSlugs.includes(slug));
  return (
    <>
      <PageHero kicker={d.name} title={d.title} lead={d.description} />
      <section className="au-sec">
        <div className="au-wrap">
          <p>{d.introduction}</p>
          <h2 className="au-sep">ما يمكن بناؤه</h2>
          <ul className="pf-list">
            {d.capabilities.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <h2 className="au-sep">الخبرة والأدلة</h2>
          <p>{d.background}</p>
          {notes.map((n) => (
            <article className="au-card" key={n.slug}>
              <h3>
                <Link href={`/ar/experience/${n.slug}/`}>{n.title}</Link>
              </h3>
              <p>{n.summary}</p>
            </article>
          ))}
          {d.projectSlugs.length > 0 && (
            <>
              <h2 className="au-sep">مشاريع أملكها</h2>
              <div className="au-grid pf-projects">
                {d.projectSlugs.map((id) => {
                  const p = getProject(id);
                  if (!p) throw Error("Missing project: " + id);
                  return (
                    <ProjectCard key={id} p={arabicProject(p)} locale="ar" />
                  );
                })}
              </div>
            </>
          )}
          <h2 className="au-sep">لنتحدث عن احتياجك</h2>
          <p>{d.enquiry}</p>
          <Link className="au-btn" href="/ar/contact/">
            ناقش مشروعك
          </Link>
        </div>
      </section>
    </>
  );
}
