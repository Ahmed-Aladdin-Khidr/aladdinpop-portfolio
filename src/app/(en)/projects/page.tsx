import {languageAlternates} from "@/lib/i18n/routing";
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { displayedProjects, mainProjects, moreProjects } from "@/data/projects";
import { site, social } from "@/lib/site";

const title = "Owned projects and developer case studies";
const description = "Explore Ahmed Aladdin's WordPress, full-stack and Flutter projects, with case studies, public code and clearly identified demos and work in progress.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: "/projects/", languages: languageAlternates("/projects/") },
  ...social("/projects/", `${title} · ${site.name}`, description, "/og/brand-v2.jpg", "Ahmed Aladdin owned projects"),
};

export default function ProjectsPage() {
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: title, description, url: `${site.url}/projects/`, mainEntity: { "@type": "ItemList", itemListElement: displayedProjects.map((project, index) => ({ "@type": "ListItem", position: index + 1, name: project.name, url: `${site.url}/projects/${project.slug}/` })) } }} />
    <PageHero kicker="Public work" title={<>Projects with <span className="au-gt">the details behind them</span></>} lead="WordPress websites and plugins, full-stack web projects and Flutter software, with case studies and public code." />
    <section className="au-sec" aria-label="Project collection"><div className="au-wrap">
      <p className="pf-domain-intro">These {displayedProjects.length} named projects are my own work. Each case study explains its scope and current status, including fictional demos, source projects and work in progress. For broader production experience and what I can build for your field, <Link href="/domains/">explore the domains</Link>.</p>
      {[{ title: "Featured projects", projects: mainProjects }, { title: "More projects", projects: moreProjects }].map(group => <section className="pf-work-group" key={group.title} aria-label={group.title}>
        <h2 className="au-sep">{group.title}</h2>
        <div className="au-grid pf-projects" data-qa-group>{group.projects.map(project => <ProjectCard key={project.slug} p={project} />)}</div>
      </section>)}
    </div></section>
  </>;
}
