"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";

const ga = process.env.NEXT_PUBLIC_GA_ID ?? "G-EHXT2SKFGH";

// Initial views come from GtmHead. History views are explicit too, so the
// shared event bridge can attach session fields. GTM auto-history views are off.
export function AnalyticsNavigation() {
  const pathname = usePathname();
  const search = useSearchParams();
  const previous = useRef<string | null>(null);

  useEffect(() => {
    const url = window.location.href;
    if (previous.current === url) return;
    const referrer = previous.current;
    previous.current = url;
    if (!referrer || !/^G-[A-Z0-9]+$/.test(ga)) return;
    const timer = window.setTimeout(() => {
      const trackedWindow = window as Window & {
        track?: (event: string, parameters: Record<string, string>) => void;
      };
      trackedWindow.track?.("page_view", {
        send_to: ga,
        page_location: url,
        page_referrer: referrer,
        page_title: document.title,
      });
    }, 0);
    return () => window.clearTimeout(timer);
  }, [pathname, search]);

  return null;
}
