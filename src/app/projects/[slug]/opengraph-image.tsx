import { caseStudies, getProject } from "@/data/projects";
import { ogImage, ogSize } from "@/lib/og";

export const dynamic = "force-static";
export const dynamicParams = false;
export const size = ogSize;
export const contentType = "image/png";
export const alt = "Project case study card for Ahmed Aladdin";

export function generateStaticParams() {
  return caseStudies.filter((p) => !p.ogImage).map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug)!;
  return ogImage({ title: p.name, badge: p.type });
}
