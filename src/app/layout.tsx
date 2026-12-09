import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { GtmBody, GtmHead } from "@/components/Gtm";
import { Sprite } from "@/components/Sprite";
import fs from "node:fs";
import path from "node:path";
import { site } from "@/lib/site";
import "./globals.css";

const UI = "/aladdin-ui/v1";
// aladdin-ui CSS is inlined (critical, ~5 KB compressed) to save two render-blocking requests; font/cursor URLs are made absolute.
const uiCss = ["tokens.css", "components.css"]
  .map((f) => fs.readFileSync(path.join(process.cwd(), "node_modules/aladdin-ui/v1", f), "utf8"))
  .join("\n")
  .replace(/url\((fonts\/[^)]+|cursor[^)]*\.svg)\)/g, `url(${UI}/$1)`);

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: ${site.headline}`, template: `%s · ${site.name}` },
  description: site.description,
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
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
        <style dangerouslySetInnerHTML={{ __html: uiCss }} />
        <script defer src={`${UI}/motion.js`} />
      </head>
      <body>
        <GtmBody />
        <Sprite />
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
            <use href="#carpet" />
          </svg>
        </button>
      </body>
    </html>
  );
}
