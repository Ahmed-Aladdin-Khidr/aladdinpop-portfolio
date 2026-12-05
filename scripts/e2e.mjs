// End-to-end smoke test against `wrangler pages dev out` (local D1). Usage:
//   npm run build && npm run db:migrate:local && npm run pages:dev   (other terminal)
//   BASE=http://localhost:8788 ADMIN_TOKEN=<from .dev.vars> node scripts/e2e.mjs
import AxeBuilder from "@axe-core/playwright";
import { execFileSync } from "node:child_process";
import { chromium } from "playwright";

const BASE = process.env.BASE ?? "http://localhost:8788";
const TOKEN = process.env.ADMIN_TOKEN;
if (!TOKEN) throw new Error("Set ADMIN_TOKEN");

let failed = 0;
const check = (name, ok, extra = "") => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${extra ? `  (${extra})` : ""}`);
  if (!ok) failed++;
};

const admin = (path, init = {}) =>
  fetch(BASE + path, { ...init, headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" } });
const countAll = async () => {
  const d = await (await admin("/api/admin/messages?status=all")).json();
  return Object.values(d.counts).reduce((a, b) => a + b, 0);
};

// Fresh rate-limit window for this run (local DB only).
execFileSync("npx", ["wrangler", "d1", "execute", "aladdinpop-messages", "--local", "--command", "DELETE FROM rate_limits"], {
  stdio: "ignore",
});

const browser = await chromium.launch({ channel: "chrome" });
const ctx0 = await browser.newContext();

async function axe(page, label) {
  const r = await new AxeBuilder({ page }).analyze();
  const bad = r.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
  check(`axe ${label}: no serious/critical`, bad.length === 0, bad.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join("; ")}`).join(", "));
}

async function fill(page, { name = "Test Person", email = "test@example.com", topic = "question", message = "Hello, this is an end-to-end test message." } = {}) {
  await page.fill("#contact-name", name);
  await page.fill("#contact-email", email);
  await page.selectOption("#contact-topic", topic);
  await page.fill("#contact-message", message);
}

// ---------- Home ----------
{
  const page = await ctx0.newPage();
  await page.goto(BASE + "/");
  check("home: one h1", (await page.locator("h1").count()) === 1);
  const titles = await page.locator("#projects article h3").allTextContents();
  check("home: exactly 4 projects, featured first", titles.length === 4 && titles[0] === "Speed & Security Toolkit", titles.join(" | "));
  check("home: live demo link to bloom", (await page.locator('#projects article >> nth=0 >> a[href="https://bloom.aladdinpop.com"]').count()) === 1);
  check("home: result row 0 → 5 / 97 → 98", (await page.locator("#projects dl").textContent()).includes("0 → 5"));
  const font = await page.evaluate(() => getComputedStyle(document.body).fontFamily);
  check("home: Inter, not Arial", /inter/i.test(font) && !/arial/i.test(font), font);
  await axe(page, "home light");
  await page.click('button[aria-label="Dark theme"]');
  await page.waitForTimeout(400); // let 150ms colour transitions finish before measuring contrast
  check("theme: aria-pressed true", (await page.getAttribute('button[aria-label="Dark theme"]', "aria-pressed")) === "true");
  await axe(page, "home dark");
  await page.reload({ waitUntil: "commit" });
  await page.waitForSelector("html[data-theme]");
  check("theme: dark persisted before hydration", (await page.getAttribute("html", "data-theme")) === "dark");
  await page.evaluate(() => localStorage.removeItem("theme"));
  await page.close();
}

// ---------- Case study ----------
{
  const page = await ctx0.newPage();
  await page.goto(BASE + "/projects/speed-security-toolkit/");
  check("case study: one h1", (await page.locator("h1").count()) === 1);
  const ld = await page.locator('script[type="application/ld+json"]').textContent();
  check("case study: BreadcrumbList + SoftwareSourceCode JSON-LD", ld.includes("BreadcrumbList") && ld.includes("SoftwareSourceCode"));
  await axe(page, "case study");
  await page.close();
}

// ---------- Contact (JS) ----------
{
  const before = await countAll();
  const page = await ctx0.newPage();
  await page.goto(BASE + "/contact/");
  await axe(page, "contact idle");
  await page.click('button[type="submit"]');
  check("validation: 4 inline errors", (await page.locator('[id$="-error"]').count()) === 4);
  check("validation: focus on first invalid field", await page.evaluate(() => document.activeElement?.id === "contact-name"));
  check("validation: aria-invalid set", (await page.getAttribute("#contact-email", "aria-invalid")) === "true");
  await axe(page, "contact errors");
  await page.fill("#contact-name", "Te");
  check("validation: error clears while fixing", (await page.locator("#contact-name-error").count()) === 0);

  await fill(page);
  await page.waitForTimeout(3100);
  await page.click('button[type="submit"]');
  await page.waitForSelector("text=your message is in");
  const ref = (await page.locator("strong.font-mono").textContent()).trim();
  check("valid: success panel with reference", /^AP-[0-9A-Z]{6}$/.test(ref), ref);
  check("valid: focus moved to success heading", await page.evaluate(() => document.activeElement?.tagName === "H3"));
  check("valid: row stored in D1", (await countAll()) === before + 1);
  await axe(page, "contact success");

  // Honeypot
  await page.click("text=Send another message");
  await fill(page);
  await page.evaluate(() => (document.querySelector("#contact-website").value = "http://spam.example"));
  await page.waitForTimeout(3100);
  await page.click('button[type="submit"]');
  await page.waitForSelector("text=your message is in");
  check("honeypot: same success UI, nothing stored", (await countAll()) === before + 1);

  // Network error, then retry
  await page.click("text=Send another message");
  await fill(page, { message: "Network error test message, should survive." });
  await page.waitForTimeout(3100);
  await page.route("**/api/contact", (r) => r.abort("internetdisconnected"));
  await page.click('button[type="submit"]');
  await page.waitForSelector("text=Something went wrong");
  check("network error: alert shown", (await page.locator('form [role="alert"]').textContent()).includes("Your text is still here"));
  check("network error: text preserved", (await page.inputValue("#contact-message")).startsWith("Network error test"));
  await page.reload();
  check("network error: draft restored from sessionStorage after reload", (await page.inputValue("#contact-message")).startsWith("Network error test"));
  await page.waitForTimeout(3100);
  await page.unroute("**/api/contact");
  await page.route("**/api/contact", (r) => r.abort("internetdisconnected"), { times: 1 });
  await page.click('button[type="submit"]');
  await page.waitForSelector("text=Try again");
  await page.click("text=Try again");
  await page.waitForSelector("text=your message is in");
  check("network error: Try again succeeds", (await countAll()) === before + 2);
  await page.close();

  // No-JS
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const nojs = await ctx.newPage();
  await nojs.goto(BASE + "/contact/");
  await fill(nojs, { name: "No Script", message: "This was sent with JavaScript turned off." });
  await Promise.all([nojs.waitForURL(/\/contact\/\?sent=AP-/), nojs.click('button[type="submit"]')]);
  check("no-JS: 303 to /contact/?sent=REF", /sent=AP-[0-9A-Z]{6}/.test(nojs.url()), nojs.url().replace(BASE, ""));
  check("no-JS: row stored", (await countAll()) === before + 3);
  await nojs.goto(BASE + "/contact/");
  await Promise.all([nojs.waitForURL(/error=1/), nojs.click('button[type="submit"]')]);
  check("no-JS invalid: lands on /contact/?error=1", nojs.url().endsWith("/contact/?error=1"));
  await ctx.close();
  const js = await ctx0.newPage();
  await js.goto(BASE + "/contact/?error=1");
  check("no-JS error message shown when JS reads the query", (await js.locator('form [role="alert"]').textContent()).includes("wasn't sent"));
  await js.goto(BASE + "/contact/?sent=AP-ABC123");
  check("no-JS success message shown when JS reads the query", (await js.locator("strong.font-mono").textContent()) === "AP-ABC123");
  await js.close();

  // Rate limit: 3 counted so far this hour (valid, retry, no-JS); 2 more reach the limit of 5.
  for (let i = 0; i < 2; i++) {
    await fetch(BASE + "/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", Origin: BASE },
      body: JSON.stringify({ name: "Rate", email: "r@example.com", topic: "other", message: `Rate limit filler message ${i}.` }),
    });
  }
  const rl = await ctx0.newPage();
  await rl.goto(BASE + "/contact/");
  await fill(rl);
  await rl.waitForTimeout(3100);
  await rl.click('button[type="submit"]');
  await rl.waitForSelector("text=Too many messages");
  check("rate limit: 6th submit shows 429 copy", true);
  check("rate limit: nothing stored", (await countAll()) === before + 5);
  await rl.close();
}

// ---------- Admin ----------
{
  const r401 = await fetch(BASE + "/api/admin/messages");
  check("admin API: 401 without token", r401.status === 401);
  const page = await ctx0.newPage();
  page.on("dialog", (d) => d.accept());
  await page.goto(BASE + "/admin/");
  check("admin: noindex meta", (await page.getAttribute('meta[name="robots"]', "content")).includes("noindex"));
  await page.fill("#admin-token", "wrong-token");
  await page.click("button[type=submit]");
  await page.waitForSelector("text=Signed out");
  check("admin: wrong token → signed-out state", true);
  await page.fill("#admin-token", TOKEN);
  await page.click("button[type=submit]");
  await page.waitForSelector('[role="tabpanel"] li');
  const newTab = await page.locator('[role="tab"]', { hasText: "New" }).textContent();
  const n = Number(/\((\d+)\)/.exec(newTab)[1]);
  check("admin: list loads with new count", n > 0, newTab);
  await axe(page, "admin list");
  await page.locator('[role="tabpanel"] li button[aria-expanded]').first().click();
  await page.waitForSelector("text=Delete forever");
  await page.waitForTimeout(300);
  check("admin: opening marks read", (await page.locator('[role="tab"]', { hasText: "New" }).textContent()) === `New (${n - 1})`);
  check("admin: reply mailto has ref subject", (await page.getAttribute('a:has-text("Reply")', "href")).includes("Re%3A%20your%20message%20(AP-"));
  await page.click('li button:text-is("Archive")');
  await page.waitForSelector("text=archived.");
  await page.click('[role="tab"]:has-text("Archived")');
  await page.waitForSelector('[role="tabpanel"] li');
  const archived = await page.locator('[role="tabpanel"] li').count();
  check("admin: archived row in Archived tab", archived >= 1);
  const totalBefore = await countAll();
  await page.locator('[role="tabpanel"] li button[aria-expanded]').first().click();
  await page.click('button:has-text("Delete forever")');
  await page.waitForSelector("text=deleted.");
  check("admin: delete forever removes the row", (await countAll()) === totalBefore - 1);
  await page.close();
}

await browser.close();
console.log(failed ? `\n${failed} check(s) failed` : "\nAll checks passed");
process.exit(failed ? 1 : 0);
