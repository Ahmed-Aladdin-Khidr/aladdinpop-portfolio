export type Section = { id: string; title: string; paragraphs?: string[]; list?: string[] };
export type Article = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  /** ISO date. */
  date: string;
  topics: string[];
  intro: string[];
  sections: Section[];
  related: { href: string; label: string; note: string }[];
  /** 1200x630 JPG in /public/og. */
  ogImage: string;
  /** Card illustration, 1200x630. */
  image: string;
};

export const articles: Article[] = [
  {
    slug: "wordpress-performance-large-sites",
    title: "Two WordPress performance problems that appear once a site gets big",
    seoTitle: "WordPress performance problems on large sites",
    description:
      "Two cases from large WordPress sites: background queries over long post history, and excerpts regenerated on every request. Plus general advice on profiling and caching.",
    date: "2026-12-13",
    topics: ["WordPress", "Performance", "PHP"],
    intro: [
      "Some performance problems stay hidden while a WordPress site is small. They show up after years of content and steady traffic. These are two of them.",
    ],
    sections: [
      {
        id: "outages",
        title: "Case 1: a long-running blog that kept going down",
        paragraphs: [
          "The first site was a blog more than 20 years old, with heavy traffic, a long post history and several languages managed with WPML. It kept going down.",
          "The bottleneck was not obvious: background queries were running repeatedly over that long post history. We tracked it down and fixed it.",
        ],
      },
      {
        id: "excerpts",
        title: "Case 2: slow listing pages",
        paragraphs: [
          "The second problem was slow listing pages. We followed the life cycle of each request with a WordPress profiler and similar tools.",
          "One excerpt function stood out. It regenerated the excerpt of every post on every request, and it was far slower than the other calls.",
          "The fix was to generate each excerpt once, save it, and refresh and warm the cache when content changes.",
        ],
      },
      {
        id: "object-caching",
        title: "Where object caching fits",
        paragraphs: [
          "I have used Redis and Memcached object caching on some servers. It can help, but profile first so you know what is actually slow.",
        ],
      },
      {
        id: "advice",
        title: "General advice for large sites",
        paragraphs: ["These are general suggestions, not a description of what was done in the cases above."],
        list: [
          "Profile a slow request before changing anything, and measure again afterwards.",
          "Look for work that is repeated on every request but only changes when content changes.",
          "Test with a realistic post history. A query that is quick on a few hundred posts may not stay quick.",
          "Include scheduled tasks and other background requests, not only page views.",
          "When you save a computed value, decide how it is refreshed when the content changes.",
          "Treat an object cache as one layer. It does not remove work that should not run at all.",
        ],
      },
    ],
    related: [
      { href: "/services/wordpress-speed-optimization/", label: "WordPress speed optimization", note: "measurement, diagnosis and verification for an existing site" },
      { href: "/projects/speed-security-toolkit/", label: "Speed & Security Toolkit", note: "a WordPress plugin for speed and hardening settings" },
      { href: "https://secure.aladdinpop.com/scanner/?utm_source=portfolio&utm_medium=crosslink&utm_campaign=wp-secure", label: "Free WordPress security scanner", note: "from the Aladdin Secure project" },
      { href: "/#projects", label: "All projects", note: "case studies with public code" },
    ],
    image: "/img/blog-wp-large-sites.svg",
    ogImage: "/og/blog-wordpress-large-sites.jpg",
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
