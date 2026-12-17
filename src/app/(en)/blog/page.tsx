import {languageAlternates} from "@/lib/i18n/routing";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { articles, formatDate } from "@/data/articles";
import { social } from "@/lib/site";

const title = "Blog";
const description = "Articles by Ahmed Aladdin on WordPress performance, development and lessons from real projects.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog/", languages: languageAlternates("/blog/") },
  ...social("/blog/", "Blog · Ahmed Aladdin", description, "/og/page-blog.jpg", "Ahmed Aladdin: blog"),
};

export default function BlogPage() {
  return (
    <>
      <PageHero kicker="Writing" title="Blog" lead="Notes on WordPress performance and development." />
      <section className="au-sec" aria-label="Articles">
        <div className="au-wrap pf-articles">
          {articles.map((a) => (
            <article key={a.slug} className="pf-facts">
              <img className="pf-article-img" src={a.image} alt="" width={1200} height={630} />
              <p className="pf-type"><time dateTime={a.date}>{formatDate(a.date)}</time></p>
              <h2 className="pf-card-h"><Link href={`/blog/${a.slug}/`}>{a.title}</Link></h2>
              <p>{a.description}</p>
              <ul className="au-tags">{a.topics.map((t) => <li key={t}>{t}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
