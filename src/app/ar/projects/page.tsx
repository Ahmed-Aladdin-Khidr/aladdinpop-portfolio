import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { displayedProjects } from "@/data/projects";
import { arabicProject } from "@/data/ar/projects";
import { languageAlternates } from "@/lib/i18n/routing";
export const metadata: Metadata = {
  title: "المشاريع ودراسات الحالة",
  description:
    "مشاريعي المملوكة في WordPress والويب وFlutter، مع كود عام وحالة إصدار واضحة.",
  alternates: {
    canonical: "/ar/projects/",
    languages: languageAlternates("/projects/"),
  },
};
export default function Projects() {
  return (
    <>
      <PageHero
        kicker="أعمال عامة"
        title="مشاريع، والتفاصيل وراءها"
        lead="مواقع وإضافات WordPress ومشاريع ويب وتطبيقات Flutter، مع دراسات حالة ومصدر عام."
      />
      <section className="au-sec">
        <div className="au-wrap">
          <p className="pf-domain-intro">
            هذه مشاريع أملكها. توضّح كل دراسة النطاق والحالة، بما في ذلك الأمثلة
            الخيالية والمشاريع المصدرية والعمل الجاري. خبرتي المهنية أوسع من هذه
            المشاريع، وبعضها سري فلا أنشر تفاصيله.
          </p>
          <div className="au-grid pf-projects">
            {displayedProjects.map((p) => (
              <ProjectCard key={p.slug} p={arabicProject(p)} locale="ar" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
