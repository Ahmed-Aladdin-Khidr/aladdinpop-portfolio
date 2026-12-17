import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies, getProject } from "@/data/projects";
import { arabicProject } from "@/data/ar/projects";
import { CaseStudy } from "@/components/CaseStudy";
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
  return <CaseStudy p={arabicProject(source)} locale="ar" />;
}
