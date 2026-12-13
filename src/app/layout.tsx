import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { AnalyticsNavigation } from "@/components/AnalyticsNavigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { GtmBody, GtmHead } from "@/components/Gtm";
import { site } from "@/lib/site";
import "./globals.css";

const UI = "/aladdin-ui/v1";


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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <GtmHead />
        <link rel="preload" href={`${UI}/fonts/cinzel-latin-700-normal.woff2`} as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href={`${UI}/fonts/inter-latin-400-normal.woff2`} as="font" type="font/woff2" crossOrigin="" />
        <link rel="stylesheet" href={`${UI}/tokens.css`} />
        <link rel="stylesheet" href={`${UI}/components.css`} />
        <script defer src={`${UI}/motion.js`} />
      </head>
      <body>
        <GtmBody />
        <Suspense fallback={null}><AnalyticsNavigation /></Suspense>
        <a className="au-skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <button className="au-top" type="button" aria-label="Back to top">
          <svg viewBox="0 0 200 60" aria-hidden="true">
            <use href="/aladdin-ui/v1/sprite.svg#carpet" />
          </svg>
        </button>
      </body>
    </html>
  );
}
