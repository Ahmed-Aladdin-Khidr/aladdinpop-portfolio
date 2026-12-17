import type { Metadata, Viewport } from "next";
import { site } from "@/lib/site";
import { SiteShell } from "@/components/SiteShell";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: ${site.headline}`, template: `%s · ${site.name}` },
  description: site.description,
  icons: {
    icon: [
      { url: "/favicon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48 96x96", type: "image/x-icon" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  openGraph: { type: "website", siteName: site.name, locale: "en", images: [site.ogImage] },
  twitter: { card: "summary_large_image", images: [site.ogImage.url] },
};

export const viewport: Viewport = { themeColor: "#0b0b2b" };

export default function EnglishLayout({children}: {children: React.ReactNode}) {return <SiteShell locale="en">{children}</SiteShell>;}
