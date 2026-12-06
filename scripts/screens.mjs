// Captures project screenshots from public demo URLs and writes AVIF + WebP at 640 and 1280 px.
// Usage: node scripts/screens.mjs   (needs Google Chrome, cwebp, dwebp and avifenc on PATH)
import { chromium } from "playwright";
import { execFileSync } from "node:child_process";
import { mkdtempSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const shots = [
  // Live WebSocket feed: wait for prices, book and chart to fill.
  { name: "market-pulse", url: "https://ahmed-aladdin-khidr.github.io/market-pulse/", wait: 15000 },
  // https://bloom.aladdinpop.com may show a cert warning; plain http is fine for a screenshot.
  { name: "bloom", url: process.env.BLOOM_URL ?? "http://bloom.aladdinpop.com/", wait: 2000 },
  // WordPress Playground boots in the browser, so give it time.
  { name: "bookwell", url: "https://booking.aladdinpop.com/", wait: 25000 },
];

const out = new URL("../public/screens/", import.meta.url).pathname;
const tmp = mkdtempSync(join(tmpdir(), "screens-"));
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });

for (const s of shots) {
  await page.goto(s.url, { waitUntil: "load", timeout: 60000 });
  await page.waitForTimeout(s.wait);
  const png = join(tmp, `${s.name}.png`);
  await page.screenshot({ path: png });
  for (const w of [640, 1280]) {
    const webp = join(out, `${s.name}-${w}.webp`);
    execFileSync("cwebp", ["-quiet", "-q", "72", "-resize", String(w), "0", png, "-o", webp]);
    const sized = join(tmp, `${s.name}-${w}.png`);
    execFileSync("dwebp", ["-quiet", webp, "-o", sized]);
    const avif = join(out, `${s.name}-${w}.avif`);
    execFileSync("avifenc", ["-q", "55", "-s", "6", sized, avif], { stdio: "ignore" });
    for (const f of [webp, avif]) console.log(f.replace(out, "public/screens/"), Math.round(statSync(f).size / 1024), "KB");
  }
}
await browser.close();
