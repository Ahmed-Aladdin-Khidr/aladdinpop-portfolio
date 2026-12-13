// Renders the blog Open Graph images (1200x630) in the site theme. Usage: node scripts/og-blog.mjs
import { chromium } from "playwright";
import { readFileSync } from "node:fs";

const pub = new URL("../public/", import.meta.url).pathname;
const font = (f) => `data:font/woff2;base64,${readFileSync(`${pub}aladdin-ui/v1/fonts/${f}`).toString("base64")}`;
const shots = [
  ["blog-wordpress-large-sites", "WordPress · Performance", "Two WordPress performance problems that appear once a site gets big"],
  ["page-blog", "Blog", "Notes on WordPress performance and development"],
];
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [name, kicker, title] of shots) {
  await page.setContent(`<style>
@font-face{font-family:C;src:url(${font("cinzel-latin-700-normal.woff2")})}
@font-face{font-family:I;src:url(${font("inter-latin-400-normal.woff2")})}
body{margin:0;width:1200px;height:630px;box-sizing:border-box;padding:80px 96px;background:radial-gradient(circle at 85% 12%,#24245a,#0b0b2b 60%);color:#fff6e0;font-family:I;display:flex;flex-direction:column;justify-content:space-between}
.k{color:#e7b54a;font-size:26px;letter-spacing:.14em;text-transform:uppercase}
h1{font:700 62px/1.25 C;margin:24px 0 0;max-width:980px}
.f{display:flex;justify-content:space-between;border-top:2px solid #e7b54a80;padding-top:28px;font-size:28px}
</style><div><div class="k">${kicker}</div><h1>${title}</h1></div><div class="f"><span>Ahmed Aladdin</span><span>aladdinpop.com</span></div>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${pub}og/${name}.jpg`, type: "jpeg", quality: 88 });
}
await browser.close();
