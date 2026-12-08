import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { GtmBody, GtmHead } from "@/components/Gtm";
import { ThemeScript } from "@/components/ThemeScript";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.headline}`, template: `%s · ${site.name}` },
  description: site.description,
  icons: { icon: "/favicon.svg", apple: "/apple-touch-icon.png" },
  openGraph: { type: "website", siteName: site.name, locale: "en", images: [site.ogImage] },
  twitter: { card: "summary_large_image", images: [site.ogImage.url] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0d12" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <ThemeScript />
        <GtmHead />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <GtmBody />
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
