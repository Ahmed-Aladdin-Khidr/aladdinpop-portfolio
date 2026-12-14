# Versioned master CV downloads

Links on Home, About and the footer resolve `src/data/cv.json`'s current release.
Versioned files in `public/cv/` are immutable; never overwrite or remove old releases.
Each release stores the master source SHA-256, PDF SHA-256, size and page count.
The initial release 2026-12-14.1 is generated from the actual current master source,
not a tailored job CV or an older export. Its personal contact details are public
once deployed; review the PDF before approving publication.

From the career repository, after updating `cv/cv-master.md` and its changelog:

    python3 tools/cv/prepare-portfolio-cv.py --project projects/portfolio-cv-release --version YYYY-MM-DD.N

This uses the existing md2tex exporter and tectonic, refuses duplicate releases,
requires exactly one PDF page and readable standard headings. Review content,
reading order and embedded fonts; the script does not validate career claims.
No automatic publish happens. Commit the PDF, manifest and source changes only
with Ahmed's authorization. Preserve this release's immutable URL for old links.

## Measurement

`CvDownload` records two separate first-party events through the existing
`window.track` / gtag session bridge:

- `cv_download`: a click/attempt. Repeated clicks while that control is receiving
  a file are ignored. Modified clicks and unsupported-API paths use the native
  download link; they cannot produce a verified completion event.
- `cv_download_complete`: the browser read the full response, its status was200,
  content type was PDF, and size plus SHA-256 matched the immutable release. The
  verified bytes are handed to the browser through a blob download. This is full
  browser receipt, not a confirmed disk save, PDF open or read. Cached receipt is
  included when all bytes and hash are verified. Repeat completed downloads count
  again; these are events, not unique people.

Both events carry cv_version/cv_placement/file_name/file_extension/link_url;
completion also carries cv_bytes. Existing ap_sid/ap_vid/ap_int/internal defaults
attach through the same bridge. Existing GA Event dimensions cv_version and
cv_placement are already saved in the verified personal property. Do not add the
click and completion counts together, or sum either with enhanced file_download.
Use completion count for verified delivery and click count for intent, broken
out by version/session/source/landing page using the local reporter.

Network interruption, timeout30seconds, partial response, wrong file or hash
mismatch never record completion. The UI offers the original direct PDF link if
verification fails. The anchor remains usable without JavaScript or required
APIs. Direct/fallback/modified/no-JS downloads cannot confirm full receipt and
are not included in completion counts. JavaScript/analytics blockers or opt-out
also mean measurement is incomplete; downloads remain functional. Completion
Analytics exceptions cannot stop the file handoff.

No new identity store, GA permission change, custom session dimension or data
collection endpoint. Session tags do not identify a verified person. The click
handler lives in the component: an earlier document-level click listener could
run before React and count ignored in-flight clicks; browser evidence drove its
removal. Collection acceptance and standard report ingestion remain separate.

References checked14December2026:
- https://developer.mozilla.org/en-US/docs/Web/API/Response/arrayBuffer
- https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest
- https://developers.google.com/analytics/devguides/collection/ga4/event-parameters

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

Completion extension: tests also exercise the actual response verifier with the
real CV bytes/Web Crypto, including held response body (headers are insufficient),
404/206/MIME/length/hash errors, abort and interruption. The saved Chrome queue
QA verifies the actual UI for delayed receipt, duplicate clicks, corrupt/truncated/
interrupted requests, direct fallback, opt-out and a throwing Analytics function.
No external Google traffic is sent by the local failure tests.
