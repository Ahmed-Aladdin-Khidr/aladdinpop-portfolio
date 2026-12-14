# Versioned master CV downloads

Links on Home, About and the footer resolve `src/data/cv.json`'s current release.
Versioned files in `public/cv/` are immutable; never overwrite or remove old releases.
Each release stores the master source SHA-256, PDF SHA-256, size and page count.
The initial release 2026-12-14.1 is generated from the actual current master source,
not a tailored job CV or an older export. Its personal contact details are public
once deployed; review the PDF before approving publication.

From the career repository, after updating `cv/cv-master.md` and its changelog:

    python3 tools/cv/prepare-portfolio-cv.py --project projects/portfolio-domains --version YYYY-MM-DD.N

This uses the existing md2tex exporter and tectonic, refuses duplicate releases,
requires exactly one PDF page and readable standard headings. Review content,
reading order and embedded fonts; the script does not validate career claims.
No automatic publish happens. Commit the PDF, manifest and source changes only
with Ahmed's authorization. Preserve this release's immutable URL for old links.

## Measurement

The delegated `cv_download` event runs through the existing `window.track` /
gtag bridge. Parameters: `cv_version`, `cv_placement` (hero/about/footer),
`file_name`, `file_extension`, `link_url`; existing `ap_sid`, `ap_vid`, `ap_int`
and internal-traffic defaults are attached by the bridge. No new identity store.
The download works with JavaScript blocked, tracking disabled or an ad blocker.
Do not prevent default navigation or wait for Analytics before serving the PDF.

This counts clicks, not completed file saves or unique people. Repeat clicks
are repeated events. Direct PDF URLs are unmeasured by page JavaScript.
GA enhanced `file_download` may also appear; use ONLY `cv_download` for this
conversion count, never sum the two. Custom events are queued before tag load;
network delivery remains best effort, including page-close/network failures.

In the verified personal GA property, register event-scoped custom dimensions
`cv_version` and `cv_placement` for breakdown reporting. Setup is authorized and is being verified in the personal account. Existing session tags retain the correlation
route without creating high-cardinality new custom dimensions. Use event count
and sessions, source/medium and landing page with an event-name filter exactly
`cv_download`; use existing tagged-session reporting for individual session
context. Do not interpret session IDs as a verified person's identity.

References checked 14 December 2026:
- https://developers.google.com/analytics/devguides/collection/ga4/event-parameters
- https://support.google.com/analytics/answer/9216061

## Verification

`node scripts/test-cv-download.mjs` after `npm run build`: executes the actual
emitted GtmHead script with stubbed browser globals; verifies a single custom
event per click, matching page-view session/visitor fields, repeated clicks,
opt-out suppression, release hashes and exported Home/About/footer links.
`npm run guardrails`, TypeScript and scoped ESLint also pass (existing image
warnings only). Initial PDF: one page, text headings/read order inspected,
all three fonts embedded with Unicode maps.

The selected Chrome queue verified Home/About at 390×844 and 1440×900,
all CV links visible with at least 44px targets and no overflow, and a successful
actual PDF download. The initial screenshot attempt failed; foreground viewport
capture succeeded. Live response headers and Google request/report ingestion
remain separate post-deployment checks. Local tests do not prove Google ingestion.
