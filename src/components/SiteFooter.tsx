import { CvDownload } from "@/components/CvDownload";
import {LanguageSwitcher} from "@/components/LanguageSwitcher";
import {localePath,type Locale} from "@/lib/i18n/routing";
import Link from "next/link";
import { site, sites } from "@/lib/site";

export function SiteFooter({locale="en"}: {locale?:Locale}) {
  const ar=locale==="ar";
  const notes: Record<string,string>={"Bookwell":"منصة إدارة العيادات · دراسة حالة","Aladdin Secure":"فحص أمان WordPress","Bright Smile Studio":"مثال تجريبي خيالي لحجز مواعيد WordPress","Bloom & Root":"مثال متجر WordPress","Market Pulse":"لوحة بيانات الأسواق المباشرة","aladdin-ui":"نظام تصميم مشترك"};
  return (
    <footer className="au-footer">
      <div className="au-band" aria-hidden="true" />
      <div className="au-wrap">
        <div className="au-foot-grid">
          <div>
            <h2>{ar?"أحمد علاء الدين":"Ahmed Aladdin"}</h2>
            <p>{ar?"تطوير مواقع WordPress وحلول الويب المتكاملة وتطبيقات Flutter. مشاريع أملكها، ودراسات حالة، وكود متاح على GitHub.":"WordPress, full-stack web and Flutter app development. Personal projects, case studies and public code on GitHub."}</p>
            <p>
              <Link href={localePath("/contact/",locale)} data-cta="footer contact">
                {ar?"أرسل رسالة":"Send a message"}
              </Link>
            </p>
          </div>
          <div>
            <h2>{ar?"المزيد من مشاريعي":"More from Aladdin"}</h2>
            <ul className="au-more">
              {sites.map((s) => (
                <li key={s.name}>
                  <a href={s.href.startsWith("/")?localePath(s.href,locale):s.href} data-cta={`footer ${s.name}`}>
                    <span className={`au-gem ${s.gem}`} aria-hidden="true" />
                    <span>
                      {s.name} <small>· {ar ? notes[s.name] : s.note}</small>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{ar?"روابط أخرى":"Elsewhere"}</h2>
            <ul className="au-more">
              <li><CvDownload placement="footer" locale={locale} /></li>
              <li><a href={site.linkedin} data-cta="footer linkedin">LinkedIn</a></li>
              <li><a href={site.github} data-cta="footer github">GitHub</a></li>
              <li><a href={site.repo}>{ar?"كود هذا الموقع":"This site’s code"}</a></li>
            </ul>
          </div>
        </div>
        <LanguageSwitcher locale={locale} placement="footer" />
        <div className="au-built">
          <span>
            {ar?"تطوير أحمد علاء الدين":"Built by Ahmed Aladdin"} · <a href={site.linkedin}>LinkedIn</a> · <a href="https://aladdinpop.com/">aladdinpop.com</a>
          </span>
          <span>{ar?"نظام التصميم: aladdin-ui v1":"Design system: aladdin-ui v1"}</span>
        </div>
      </div>
    </footer>
  );
}
