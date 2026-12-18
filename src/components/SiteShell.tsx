import { Suspense } from "react";
import { AnalyticsNavigation } from "@/components/AnalyticsNavigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { GtmBody, GtmHead } from "@/components/Gtm";
import "@/app/globals.css";
import { ui } from "@/lib/ui-url";

const UI = "/aladdin-ui/v1";

export function SiteShell({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: "en" | "ar";
}) {
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <head>
        <GtmHead />
        <link
          rel="preload"
          href={`${UI}/fonts/cinzel-latin-700-normal.woff2`}
          as="font"
          type="font/woff2"
          crossOrigin=""
        />
        <link
          rel="preload"
          href={`${UI}/fonts/inter-latin-400-normal.woff2`}
          as="font"
          type="font/woff2"
          crossOrigin=""
        />
        <link rel="stylesheet" href={ui("tokens.css")} />
        <link rel="stylesheet" href={ui("components.css")} />
        <script defer src={ui("motion.js")} />
      </head>
      <body>
        <GtmBody />
        <Suspense fallback={null}>
          <AnalyticsNavigation />
        </Suspense>
        <a className="au-skip" href="#main">
          {locale === "ar" ? "انتقل إلى المحتوى" : "Skip to content"}
        </a>
        <SiteHeader locale={locale} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter locale={locale} />
        <button
          className="au-top"
          type="button"
          aria-label={locale === "ar" ? "العودة إلى الأعلى" : "Back to top"}
        >
          <svg viewBox="0 0 200 60" aria-hidden="true">
            <use href={`${ui("sprite.svg")}#carpet`} />
          </svg>
        </button>
      </body>
    </html>
  );
}
