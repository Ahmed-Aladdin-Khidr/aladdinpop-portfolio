import type { Metadata } from "next";
import { metadata as englishMetadata } from "../(en)/layout";
import { SiteShell } from "@/components/SiteShell";
export const metadata: Metadata = {
  ...englishMetadata,
  title: {
    default: "أحمد علاء الدين خضر — تطوير WordPress والويب وتطبيقات Flutter",
    template: "%s · أحمد علاء الدين",
  },
  description:
    "أحمد علاء الدين خضر، مطوّر WordPress وحلول الويب المتكاملة وتطبيقات Flutter من مصر. تعرّف على خبرتي ومشاريعي المملوكة ودراسات الحالة.",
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
