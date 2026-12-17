"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import manifest from "@/data/cv.json";
import { receiveVerifiedCv } from "@/lib/cv-download";

const current = manifest.releases.find((release) => release.version === manifest.current);
if (!current) throw new Error("Current master CV release is missing");
const release = current;

type TrackedWindow = Window & {
  apTrackingDisabled?: boolean;
  track?: (event: string, params: Record<string, string | number>) => void;
};

export function CvDownload({ placement, className, locale="en" }: { placement: string; className?: string; locale?: "en"|"ar" }) {
  const ar=locale==="ar";
  const [state, setState] = useState<"idle" | "receiving" | "ready" | "error">("idle");
  const active = useRef<AbortController | null>(null);
  useEffect(() => () => active.current?.abort(), []);

  function track(name: string, extra: Record<string, string | number> = {}) {
    const tracked = window as TrackedWindow;
    if (tracked.apTrackingDisabled) return;
    try {
      tracked.track?.(name, {
        cv_version: release.version, cv_placement: placement,
        file_name: release.href, file_extension: "pdf",
        link_url: new URL(release.href, window.location.origin).href,
        transport_type: "beacon", ...extra,
      });
    } catch { /* Analytics must never break delivery. */ }
  }

  async function download(event: MouseEvent<HTMLAnchorElement>) {
    const native = event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (active.current && !native) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    track("cv_download");
    // Native links still work without JS, on modified clicks or without the APIs.
    if (native) return;
    if (!window.crypto?.subtle || typeof URL.createObjectURL !== "function") return;
    event.preventDefault();
    const controller = new AbortController();
    active.current = controller;
    setState("receiving");
    const timer = window.setTimeout(() => controller.abort(), 30000);
    try {
      const bytes = await receiveVerifiedCv(release, controller.signal);
      if (controller.signal.aborted) return;
      const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = release.filename;
      link.hidden = true;
      document.body.appendChild(link);
      try { link.click(); } finally {
        link.remove();
        // Give the browser time to start consuming the blob, including on mobile.
        window.setTimeout(() => URL.revokeObjectURL(url), 60000);
      }
      setState("ready");
      track("cv_download_complete", { cv_bytes: bytes.byteLength });
    } catch {
      if (active.current === controller) setState("error");
    } finally {
      window.clearTimeout(timer);
      if (active.current === controller) active.current = null;
    }
  }

  return (
    <>
      <a href={release.href} download={release.filename} className={className}
        onClick={download} aria-busy={state === "receiving"} aria-disabled={state === "receiving"}
        data-cv-version={release.version} data-cv-placement={placement}>
        {state === "receiving" ? (ar?"جارٍ تنزيل السيرة الذاتية…":"Downloading CV…") : <>{ar?"تنزيل السيرة الذاتية بالإنجليزية":"Download CV"} <span className="pf-cv-format">(PDF)</span></>}
      </a>
      <span role="status" className={state === "error" ? "au-status is-err" : "au-sr"}>
        {state === "error" ? (ar?"تعذر التحقق من التنزيل. جرّب رابط PDF المباشر.":"Couldn’t verify the download. Try the direct PDF link.") : state === "ready" ? (ar?"تم استلام السيرة الذاتية. سيحفظها متصفحك.":"CV received. Your browser will handle saving it.") : state === "receiving" ? (ar?"جارٍ استلام السيرة الذاتية.":"Receiving CV.") : ""}
      </span>
      {state === "error" && <a href={release.href} download={release.filename} className={className}>{ar?"تنزيل PDF مباشرة":"Direct PDF download"}</a>}
    </>
  );
}
