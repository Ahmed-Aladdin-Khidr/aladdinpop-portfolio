import { CvDownload } from "@/components/CvDownload";
import Link from "next/link";
import { site, sites } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="au-footer">
      <div className="au-band" aria-hidden="true" />
      <div className="au-wrap">
        <div className="au-foot-grid">
          <div>
            <h2>Ahmed Aladdin</h2>
            <p>WordPress, full-stack web and Flutter app development. Personal projects, case studies and public code on GitHub.</p>
            <p>
              <Link href="/contact/" data-cta="footer contact">
                Send a message
              </Link>
            </p>
          </div>
          <div>
            <h2>More from Aladdin</h2>
            <ul className="au-more">
              {sites.map((s) => (
                <li key={s.name}>
                  <a href={s.href} data-cta={`footer ${s.name}`}>
                    <span className={`au-gem ${s.gem}`} aria-hidden="true" />
                    <span>
                      {s.name} <small>· {s.note}</small>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Elsewhere</h2>
            <ul className="au-more">
              <li><CvDownload placement="footer" /></li>
              <li><a href={site.linkedin} data-cta="footer linkedin">LinkedIn</a></li>
              <li><a href={site.github} data-cta="footer github">GitHub</a></li>
              <li><a href={site.repo}>This site&apos;s code</a></li>
            </ul>
          </div>
        </div>
        <div className="au-built">
          <span>
            Built by Ahmed Aladdin · <a href={site.linkedin}>LinkedIn</a> · <a href="https://aladdinpop.com/">aladdinpop.com</a>
          </span>
          <span>Design system: aladdin-ui v1</span>
        </div>
      </div>
    </footer>
  );
}
