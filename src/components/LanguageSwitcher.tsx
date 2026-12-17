"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { localePath, type Locale } from "@/lib/i18n/routing";
/** Standard crawlable links work before hydration; full navigation sets html
 * lang/dir in the server-rendered document rather than patching the DOM. */
export function LanguageSwitcher({
  locale,
  placement,
}: {
  locale: Locale;
  placement: "header" | "footer";
}) {
  const path = usePathname() || "/";
  const [suffix, setSuffix] = useState("");
  useEffect(() => {
    const current = new URL(window.location.href),
      query = new URLSearchParams();
    for (const key of [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "ap_internal",
      "ap_notrack",
    ]) {
      const value = current.searchParams.get(key);
      if (value) query.set(key, value);
    }
    setSuffix((query.size ? "?" + query.toString() : "") + current.hash);
  }, [path]);
  if (path.startsWith("/admin")) return null;
  return (
    <nav
      className="pf-language-switch"
      aria-label={locale === "ar" ? "لغة الموقع" : "Site language"}
      data-placement={placement}
    >
      <a
        href={localePath(path, "en") + suffix}
        hrefLang="en"
        lang="en"
        aria-current={locale === "en" ? "page" : undefined}
      >
        EN
      </a>
      <a
        href={localePath(path, "ar") + suffix}
        hrefLang="ar"
        lang="ar"
        aria-current={locale === "ar" ? "page" : undefined}
      >
        العربية
      </a>
    </nav>
  );
}
