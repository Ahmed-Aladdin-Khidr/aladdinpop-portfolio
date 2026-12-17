import {languageAlternates} from "@/lib/i18n/routing";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { articles, formatDate, getArticle } from "@/data/articles";
import { personId, site, social } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  const url = `/blog/${a.slug}/`;
  return {
    title: { absolute: `${a.seoTitle} · ${site.name}` },
    description: a.description,
    alternates: { canonical: url, languages: languageAlternates(url) },
    ...social(url, a.title, a.description, a.ogImage, a.title, "article"),
  };
}

export default async function ArticlePage({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const pageUrl = `${site.url}/blog/${a.slug}/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: a.title,
        description: a.description,
        datePublished: a.date,
        image: `${site.url}${a.ogImage}`,
        mainEntityOfPage: pageUrl,
        author: { "@type": "Person", "@id": personId, name: site.name },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog/` },
          { "@type": "ListItem", position: 3, name: a.title, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero kicker={a.topics.slice(0, 2).join(" · ")} title={a.title}>
        <p className="au-lead">
          By <Link href="/about/" rel="author">{site.name}</Link> · <time dateTime={a.date}>{formatDate(a.date)}</time>
        </p>
      </PageHero>
      <section className="au-sec" aria-label="Article">
        <article className="au-wrap pf-article">
          <nav aria-label="Breadcrumb" className="pf-article-crumbs">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/blog/">Blog</Link>
          </nav>
          {a.intro.map((p) => <p key={p}>{p}</p>)}
          {a.sections.map((s) => (
            <section key={s.id} aria-labelledby={`${s.id}-h`}>
              <h2 id={`${s.id}-h`}>{s.title}</h2>
              {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
              {s.list && <ul className="pf-list">{s.list.map((i) => <li key={i}>{i}</li>)}</ul>}
            </section>
          ))}
          <section aria-labelledby="related-h">
            <h2 id="related-h">Related work</h2>
            <ul className="pf-list">
              {a.related.map((r) => (
                <li key={r.href}>
                  <a className="pf-link" href={r.href} data-cta={`blog ${r.label}`}>{r.label}</a>: {r.note}
                </li>
              ))}
            </ul>
          </section>
        </article>
      </section>
    </>
  );
}
