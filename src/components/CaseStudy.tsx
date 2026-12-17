import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Mockup } from "@/components/ProjectCard";
import { Icon } from "@/components/Sprite";
import { liveUrl, type Project } from "@/data/projects";
import { personId, site } from "@/lib/site";
import { domains } from "@/data/domains";
import { arabicDomains } from "@/data/ar/domains";

/** Shared case study layout: both languages render this, so they cannot drift apart. */
const copy = {
  en: { crumbs: "Breadcrumb", home: "Home", projects: "Projects", idea: "Business case:", openLive: "Open the live site", code: "Code on GitHub", use: "Use this platform", caseStudy: "Case study", role: "Role", roleValue: "Built end to end", year: "Year", stack: "Stack", problem: "Problem", built: "What I built", decisions: "Technical decisions", results: "Results", screens: "Real product screens", screensNote: "Actual interfaces captured with sample data. No real patient information is shown.", openImage: "Open full image", moreIn: "More in", live: "Live site", all: "All projects" },
  ar: { crumbs: "مسار التنقل", home: "الرئيسية", projects: "المشاريع", idea: "الفكرة التجارية:", openLive: "افتح الموقع", code: "المصدر على GitHub", use: "استخدم المنصة", caseStudy: "دراسة المشروع", role: "الدور", roleValue: "تنفيذ كامل", year: "السنة", stack: "التقنيات", problem: "المشكلة", built: "ما تم بناؤه", decisions: "قرارات التنفيذ", results: "النتائج وحدودها", screens: "شاشات المنتج", screensNote: "واجهات فعلية ببيانات تجريبية. لا تظهر أي بيانات مرضى حقيقية.", openImage: "افتح الصورة كاملة", moreIn: "المزيد في", live: "الموقع", all: "كل المشاريع" },
};

function Block({ id, title, items }: { id: string; title: string; items: string[] }) {
  return (
    <section aria-labelledby={id} className="pf-block">
      <h2 id={id} className="au-sep">{title}</h2>
      {items.length === 1 ? (
        <p>{items[0]}</p>
      ) : (
        <ul className="pf-list">
          {items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function CaseStudy({ p, locale }: { p: Project; locale: "en" | "ar" }) {
  const cs = p.caseStudy!;
  const t = copy[locale];
  const base = locale === "ar" ? "/ar" : "";
  const pageUrl = `${site.url}${base}/projects/${p.slug}/`;
  const list = locale === "ar" ? arabicDomains : domains;

  const jsonLd = {
    "@context": "https://schema.org",
    "inLanguage": locale,
    "@graph": [
      {
        "@type": ["CreativeWork", "SoftwareSourceCode"],
        "@id": `${pageUrl}#project`,
        mainEntityOfPage: pageUrl,
        image: `${site.url}${p.ogImage}`,
        name: p.name,
        description: cs.seoDescription,
        codeRepository: p.repo,
        author: { "@type": "Person", "@id": personId, name: site.name },
        ...(p.live ? { url: p.live } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.home, item: `${site.url}${base}/` },
          { "@type": "ListItem", position: 2, name: t.projects, item: `${site.url}${base}/projects/` },
          { "@type": "ListItem", position: 3, name: p.name, item: pageUrl },
        ],
      },
    ],
  };

  const live = liveUrl(p);
  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="au-hero pf-page-hero pf-case-hero">
        <div className="au-stars" />
        <div className="au-stars s2" />
        <div className="au-moon" />
        <div className="au-tent-bottom" aria-hidden="true" />
        <div className="au-wrap pf-case-grid">
          <div>
            <nav aria-label={t.crumbs} className="pf-crumbs">
              <Link href={`${base}/`}>{t.home}</Link> <span aria-hidden="true">/</span> <Link href={`${base}/projects/`}>{t.projects}</Link> <span aria-hidden="true">/</span>{" "}
              <span aria-current="page">{p.name}</span>
            </nav>
            <span className="au-kicker">✦ {p.type}{p.status && <> · {p.status}</>}</span>
            <h1>{p.name}</h1>
            <p className="au-lead">{cs.summary}</p>
            {p.idea && (
              <p className="pf-idea-hero">
                <strong>{t.idea}</strong> {p.idea}
              </p>
            )}
            <p className="pf-cta">
              {live && (
                <a className="au-btn" href={live} data-cta={`case live ${p.slug}`}>
                  {p.liveLabel ?? t.openLive}
                </a>
              )}
              <a className="au-btn au-btn--ghost" href={p.repo} data-cta={`case github ${p.slug}`}>
                {t.code}
              </a>
              {p.additionalRepos?.map((repo) => (
                <a key={repo.url} className="pf-link" href={repo.url}>{repo.label}</a>
              ))}
            </p>
            {p.additionalLinks && <p className="pf-cta" aria-label={t.use}>
              {p.additionalLinks.map(link => <a key={link.url} className="au-btn au-btn--ghost" href={link.url}>{link.label}</a>)}
            </p>}
          </div>
          <div className="pf-case-shot">
            {p.mockup || p.image ? <Mockup p={p} eager locale={locale} sizes="(min-width: 900px) 540px, 92vw" /> : <div className="pf-code-shot"><Icon id="code" size={80} /></div>}
          </div>
        </div>
      </section>
      <section className="au-sec" aria-label={t.caseStudy}>
        <div className="au-wrap pf-case">
          <dl className="pf-facts">
            <div><dt>{t.role}</dt><dd>{t.roleValue}</dd></div>
            <div><dt>{t.year}</dt><dd>{cs.year}</dd></div>
            <div><dt>{t.stack}</dt><dd><ul className="au-tags">{p.stack.map((s) => <li key={s}><bdi>{s}</bdi></li>)}</ul></dd></div>
          </dl>
          <div className="pf-prose">
            <Block id="problem-h" title={t.problem} items={cs.problem} />
            <Block id="built-h" title={t.built} items={cs.built} />
            {cs.screenshots && (
              <section className="pf-block pf-product-screens" aria-labelledby="product-screens-h">
                <h2 id="product-screens-h" className="au-sep">{t.screens}</h2>
                <p>{t.screensNote}</p>
                <div className="pf-screen-gallery">
                  {cs.screenshots.map((screen) => (
                    <figure key={screen.src} className={screen.width > screen.height ? "pf-screen-wide" : "pf-screen-phone"}>
                      <a href={screen.src} target="_blank" rel="noopener" aria-label={`${t.openImage}: ${screen.caption}`}>
                        <img src={screen.src} width={screen.width} height={screen.height} alt={screen.alt} loading="lazy" decoding="async" />
                      </a>
                      <figcaption>{screen.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}
            <Block id="decisions-h" title={t.decisions} items={cs.decisions} />
            <Block id="results-h" title={t.results} items={cs.results} />
            {p.demoNote && <p className="pf-note">{p.demoNote}</p>}
            {list.filter(domain => domain.projectSlugs.includes(p.slug)).map(domain => <p key={domain.slug}><Link className="pf-link" href={`${base}/domains/${domain.slug}/`}>{t.moreIn} {domain.name}</Link></p>)}
            <p className="pf-cta">
              {live && <a className="au-btn" href={live}>{t.live}</a>}
              <a className="au-btn au-btn--ghost is-light" href={p.repo}>GitHub</a>
              <Link className="au-btn au-btn--ghost is-light" href={`${base}/projects/`}>{t.all}</Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
