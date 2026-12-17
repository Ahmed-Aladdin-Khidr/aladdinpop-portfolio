import {languageAlternates,localePath} from "@/lib/i18n/routing";
import type { MetadataRoute } from "next";
import { servicePages } from "@/data/service-pages";
import { articles } from "@/data/articles";
import { caseStudies } from "@/data/projects";
import { site } from "@/lib/site";
import { domains } from "@/data/domains";
import { experienceNotes } from "@/data/experience";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const english:MetadataRoute.Sitemap = [
    { url: `${site.url}/`, priority: 1 },
    { url: `${site.url}/projects/`, priority: 0.8 },
    { url: `${site.url}/services/`, priority: 0.7 },
    { url: `${site.url}/domains/`, priority: 0.7 },
    ...domains.map(domain => ({ url: `${site.url}/domains/${domain.slug}/`, priority: 0.7 })),
    ...experienceNotes.map(note => ({ url: `${site.url}/experience/${note.slug}/`, priority: 0.6 })),
    { url: `${site.url}/about/`, priority: 0.6 },
    { url: `${site.url}/contact/`, priority: 0.5 },
    { url: `${site.url}/blog/`, priority: 0.6 },
    ...articles.map((a) => ({ url: `${site.url}/blog/${a.slug}/`, lastModified: a.date, priority: 0.7 })),
    ...servicePages.map((s) => ({ url: `${site.url}/services/${s.slug}/`, priority: 0.8 })),
    ...caseStudies.map((p) => ({ url: `${site.url}/projects/${p.slug}/`, priority: 0.8 })),
  ];
  return english.flatMap(entry=>{
    const path=new URL(entry.url).pathname;
    const languages=Object.fromEntries(Object.entries(languageAlternates(path)).map(([language,value])=>[language,site.url+value]));
    return [{...entry,alternates:{languages}},{...entry,url:site.url+localePath(path,'ar'),alternates:{languages}}];
  });
}
