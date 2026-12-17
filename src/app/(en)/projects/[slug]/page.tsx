import {languageAlternates} from "@/lib/i18n/routing";
import type { Metadata } from "next";
import { CaseStudy } from "@/components/CaseStudy";
import { notFound } from "next/navigation";
import { caseStudies, getProject } from "@/data/projects";
import { site, social } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p?.caseStudy) return {};
  const url = `/projects/${p.slug}/`;
  return {
    title: { absolute: `${p.caseStudy.seoTitle} · ${site.name}` },
    description: p.caseStudy.seoDescription,
    alternates: { canonical: url, languages: languageAlternates(url) },
    ...social(url, p.caseStudy.seoTitle, p.caseStudy.seoDescription, p.ogImage ?? "/og/brand-v2.jpg", `${p.name}: ${p.type}`, "article"),
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p?.caseStudy) notFound();
  return <CaseStudy p={p} locale="en" />;
}
