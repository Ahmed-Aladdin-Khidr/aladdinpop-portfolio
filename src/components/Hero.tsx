import { CvDownload } from "@/components/CvDownload";
import {localePath,type Locale} from "@/lib/i18n/routing";
import Link from "next/link";
import { mainProjects } from "@/data/projects";
import { aiTools } from "@/lib/site";
import { ui } from "@/lib/ui-url";

const gems = ["emerald", "ruby", "amber", "gold", "emerald"];
const bookwell = mainProjects.find(project => project.slug === "bookwell-clinic-platform");
const summoned = [bookwell, mainProjects.find(project => project.slug === "aladdin-secure"), mainProjects.find(project => project.slug === "speed-security-toolkit")].filter((project): project is (typeof mainProjects)[number] => Boolean(project));

export function Hero({locale="en"}: {locale?:Locale}) {
  const ar=locale==="ar";
  return (
    <section className="au-hero pf-hero" aria-labelledby="hero-h">
      <div className="au-stars" />
      <div className="au-stars s2" />
      <div className="au-moon" />
      <div className="au-tent-bottom" aria-hidden="true" />
      <div className="au-wrap pf-hero-grid">
        <div className="pf-hero-text">
          <span className="au-kicker">✦ {ar?"أحمد علاء الدين خضر":"Ahmed Aladdin Khidr"}</span>
          <h1 id="hero-h">
            {ar?<>مهندس برمجيات، <span className="au-gt">ويب متكامل وFlutter وWordPress</span></>:<>Software engineer, <span className="au-gt">full-stack, Flutter & WordPress</span></>}
          </h1>
          <p className="au-lead">
{ar?"أطوّر مواقع WordPress وحلول الويب المتكاملة وتطبيقات Flutter للهاتف وسطح المكتب. خبرتي العملية الأقوى في WordPress. أستخدم أدوات الذكاء الاصطناعي لدعم التطوير، مع مراجعة الكود واختبار رحلات الاستخدام المهمة قبل الإصدار.":"I build WordPress websites, full-stack web solutions and Flutter apps for mobile and desktop. WordPress is my strongest production background. AI tools support development; I review the code and test important user journeys before release."}
          </p>
          <p className="pf-tagline">{ar?"علاء الدين وجد الجني؛ وأنا وجدت الذكاء الاصطناعي.":"Aladdin found the genie; I found AI."}</p>
          <p className="pf-cta">
            <CvDownload placement="hero" locale={locale} className="au-btn au-btn--ghost" />
            <Link className="au-btn" href={localePath("/projects/",locale)} data-cta="hero projects">
              {ar?"استعرض المشاريع":"View projects"}
            </Link>
            <Link className="au-btn au-btn--ghost" href={localePath("/contact/",locale)} data-cta="hero contact">
              {ar?"تواصل معي":"Get in touch"}
            </Link>
          </p>
          <ul className="pf-tools" aria-label={ar?"أدوات الذكاء الاصطناعي التي أستخدمها":"AI tools I build with"}>
            {aiTools.map((t, i) => (
              <li key={t} className="au-chip au-glass">
                <span className={`au-gem ${gems[i]}`} aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="pf-art">
          <div className="au-halo" aria-hidden="true" />
          <figure className="au-portrait pf-me" aria-hidden="true">
            <img src="/img/ahmed-240.webp" srcSet="/img/ahmed-240.webp 240w, /img/ahmed-460.webp 460w" sizes="220px" width={220} height={220} alt="" decoding="async" />
          </figure>
          <svg aria-hidden="true" className="pf-smoke" viewBox="0 0 400 400" fill="none">
            <defs>
              <linearGradient id="pf-sm" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0" stopColor="#2dd4bf" />
                <stop offset="1" stopColor="#f6d58a" />
              </linearGradient>
            </defs>
            <path className="au-smoke" d="M190 262c30-8 44-34 26-56s-4-52 30-62 30-30 18-70" stroke="url(#pf-sm)" strokeWidth="6" strokeLinecap="round" />
            <path className="au-smoke s2" d="M194 268c36-4 50-30 38-56s4-50 24-62" stroke="url(#pf-sm)" strokeWidth="3" strokeLinecap="round" opacity=".7" />
          </svg>
          <svg aria-hidden="true" className="pf-lamp" viewBox="12 35 40 19">
            <defs>
              <linearGradient id="pf-g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#fff1c4" />
                <stop offset=".45" stopColor="#e7b54a" />
                <stop offset="1" stopColor="#a8721a" />
              </linearGradient>
            </defs>
            <path d="M17 44c3 0 5-2 9-2h13c2 0 3-2 6-3 2-.6 3 .5 2 1.6L44 44c-1 2-3 4-6 4H28c-3 0-4-1-6-1h-3c-1.5 0-3-.8-2-3z" fill="url(#pf-g)" />
            <path d="M27 42c0-2 3-3 6-3s5 1 5 3" stroke="url(#pf-g)" strokeWidth="2" />
            <rect x="26" y="48" width="12" height="3" rx="1.5" fill="url(#pf-g)" />
          </svg>
          <i className="pf-rub r1" aria-hidden="true" />
          <i className="pf-rub r2" aria-hidden="true" />
          <i className="pf-rub r3" aria-hidden="true" />
          <div className="au-carpet-wrap pf-carpet" aria-hidden="true">
            <i className="au-wind" />
            <svg className="au-carpet au-carpet-wave" viewBox="0 0 200 60">
              <use href={`${ui("sprite.svg")}#carpet`} />
            </svg>
          </div>
          <div className="pf-summons" data-qa-ignore>
          {summoned.map((p, i) => (
            <Link
              key={p.slug}
              href={localePath(`/projects/${p.slug}/`,locale)}
              className={`au-card pf-summon s${i + 1}${p === bookwell ? " is-featured" : ""}`}
              aria-label={p === bookwell ? (ar?"Bookwell — منصة العيادات المميزة":"Bookwell — featured clinic-management platform") : p.name}
              data-m="summon"
              data-cta={`hero card ${p.slug}`}
              style={{ ["--d" as string]: `${600 + i * 250}ms`, ["--i" as string]: i }}
            >
              <img src={p.image?.src ?? `/mockups/${p.mockup}-320.webp`} width={160} height={100} alt="" loading="lazy" decoding="async" />
              <span>{p.name}{p === bookwell && <small aria-hidden="true">✦</small>}</span>
            </Link>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
