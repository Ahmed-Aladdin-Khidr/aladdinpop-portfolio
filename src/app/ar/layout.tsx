import type { Metadata } from "next";
import { metadata as englishMetadata } from "../(en)/layout";
import { SiteShell } from "@/components/SiteShell";
export const metadata: Metadata = {
  ...englishMetadata,
  title: {
    default: "أحمد علاء الدين خضر — مهندس برمجيات: ويب متكامل وFlutter وWordPress",
    template: "%s · أحمد علاء الدين",
  },
  description:
    "أحمد علاء الدين خضر، مهندس برمجيات من مصر: حلول ويب متكاملة وتطبيقات Flutter وإضافات وقوالب WordPress. تعرّف على خبرتي ومشاريعي ودراسات الحالة.",
  openGraph: {
    ...englishMetadata.openGraph,
    locale: "ar",
    siteName: "أحمد علاء الدين",
  },
};
export default function ArabicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SiteShell locale="ar">{children}</SiteShell>;
}
