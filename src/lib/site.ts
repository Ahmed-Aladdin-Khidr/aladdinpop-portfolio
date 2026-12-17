export const site = {
  name: "Ahmed Aladdin",
  fullName: "Ahmed Aladdin Khidr",
  headline: "WordPress, Full-Stack & Flutter Developer",
  url: "https://aladdinpop.com",
  description:
    "Ahmed Aladdin Khidr: Egypt-based WordPress and full-stack developer. Business websites, WooCommerce, custom themes, plugins and integrations, plus Flutter applications.",
  github: "https://github.com/Ahmed-Aladdin-Khidr",
  linkedin: "https://www.linkedin.com/in/ahmed-aladdin-3b52a81ab",
  repo: "https://github.com/Ahmed-Aladdin-Khidr/aladdinpop-portfolio",
  contactEndpoint: "https://contact.aladdinpop.com/",
  ogImage: { url: "/og/ahmed-share.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "Ahmed Aladdin" },
};

export const personId = `${site.url}/#person`;

/** The AI tools Ahmed builds with (the lamp). */
export const aiTools = ["Claude Code", "Codex", "Cursor", "Copilot", "Gemini"];

const x = (u: string, c: string) => `${u}?utm_source=portfolio&utm_medium=crosslink&utm_campaign=${c}`;
/** "More from Aladdin": every public site we own. */
export const sites = [
  { name: "Bookwell", note: "Clinic-management platform · case study", href: "/projects/bookwell-clinic-platform/", gem: "emerald" },
  { name: "Aladdin Secure", note: "WordPress security scanner", href: x("https://secure.aladdinpop.com/", "wp-secure"), gem: "emerald" },
  { name: "Bright Smile Studio", note: "Fictional WordPress booking demo", href: x("https://booking.aladdinpop.com/", "booking"), gem: "gold" },
  { name: "Bloom & Root", note: "Small-shop WordPress demo", href: x("https://bloom.aladdinpop.com/", "bloom"), gem: "ruby" },
  { name: "Market Pulse", note: "Live market dashboard", href: x("https://markets.aladdinpop.com/", "market-pulse"), gem: "amber" },
  { name: "aladdin-ui", note: "Shared design system", href: x("https://ui.aladdinpop.com/", "aladdin-ui"), gem: "gold" },
];

/** Open Graph + Twitter tags for a page (1200x630 themed JPG in /public/og). */
export function social(url: string, title: string, description: string, image: string, alt: string, type: "website" | "article" | "profile" = "website", imageDimensions = { width: 1200, height: 630 }) {
  const img = { url: image, ...imageDimensions, type: image.endsWith(".webp") ? "image/webp" : image.endsWith(".png") ? "image/png" : "image/jpeg", alt };
  return {
    openGraph: { type, url, title, description, siteName: site.name, locale: "en", images: [img] },
    twitter: { card: "summary_large_image" as const, title, description, images: [{ url: image, alt }] },
  };
}
