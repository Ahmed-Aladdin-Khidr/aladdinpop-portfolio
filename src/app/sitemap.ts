import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/projects";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${site.url}/`, lastModified, priority: 1 },
    { url: `${site.url}/services/`, lastModified, priority: 0.7 },
    { url: `${site.url}/about/`, lastModified, priority: 0.6 },
    { url: `${site.url}/contact/`, lastModified, priority: 0.5 },
    ...caseStudies.map((p) => ({ url: `${site.url}/projects/${p.slug}/`, lastModified, priority: 0.8 })),
  ];
}
