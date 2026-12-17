"use client";
import Link from "next/link";
import {localePath,type Locale} from "@/lib/i18n/routing";
import { useCallback, useEffect, useRef, useState } from "react";

export type DomainSlide = {
  slug: string; name: string; description: string; image: string; imageAlt: string;
  imageLabel: string; headline: string; examples: { name: string; href: string }[];
};

function DomainGlyph({ slug }: { slug: string }) {
  const paths: Record<string, string> = {
    "clinics-healthcare": "M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z",
    "finance-data": "M4 3v17h17M7 15l4-5 4 3 5-7M16 6h4v4",
    "commerce-retail": "M5 7h14l2 14H3L5 7ZM8 8V6a4 4 0 0 1 8 0v2",
    "education-training": "m2 8 10-5 10 5-10 5L2 8Zm4 3v6c4 3 8 3 12 0v-6M22 8v8",
    "property-real-estate": "m3 11 9-8 9 8M5 9v12h14V9M9 21v-8h6v8",
    "communities-hiring": "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21v-3a7 7 0 0 1 14 0v3M18 4a4 4 0 0 1 0 8M19 15a5 5 0 0 1 3 5v1",
  };
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[slug]} /></svg>;
}

export function DomainShowcase({ slides, locale="en" }: { slides: DomainSlide[]; locale?:Locale }) {
  const ar=locale==="ar";
  const region = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [documentVisible, setDocumentVisible] = useState(true);
  const [announcement, setAnnouncement] = useState("");
  const canRotate = ready && playing && !reduced && !focused && visible && documentVisible;

  useEffect(() => {
    setReady(true);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => { setReduced(motion.matches); if (motion.matches) setPlaying(false); };
    const updateVisibility = () => setDocumentVisible(document.visibilityState === "visible");
    updateMotion(); updateVisibility();
    motion.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    const observer = new IntersectionObserver(entries => setVisible(entries.some(entry => entry.isIntersecting)), { threshold: 0.2 });
    if (region.current) observer.observe(region.current);
    const header = document.querySelector(".au-header");
    const updateHeader = () => region.current?.style.setProperty("--pf-header-height", `${header?.getBoundingClientRect().height ?? 64}px`);
    const headerObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateHeader) : null;
    if (header) headerObserver?.observe(header);
    updateHeader();
    return () => { observer.disconnect(); headerObserver?.disconnect(); motion.removeEventListener("change", updateMotion); document.removeEventListener("visibilitychange", updateVisibility); };
  }, []);

  const go = useCallback((index: number, manual = false) => {
    const next = (index + slides.length) % slides.length;
    const element = track.current;
    const child = element?.children[next] as HTMLElement | undefined;
    const first = element?.children[0] as HTMLElement | undefined;
    if (!element || !child || !first) return;
    if (manual) { setPlaying(false); setAnnouncement(`${slides[next].name}, ${next + 1} ${ar?"من":"of"} ${slides.length}`); }
    element.scrollTo({ left: child.offsetLeft - first.offsetLeft, behavior: reduced ? "instant" : "smooth" });
    setActive(next);
  }, [slides, reduced, ar]);

  useEffect(() => { if (!canRotate) return; const timer = setInterval(() => go(active + 1), 5000); return () => clearInterval(timer); }, [canRotate, active, go]);

  useEffect(() => {
    const rail = railRef.current, button = rail?.querySelectorAll("button")[active];
    if (rail && button && rail.scrollWidth > rail.clientWidth) rail.scrollTo({ left: Math.max(0, button.offsetLeft - (rail.clientWidth - button.clientWidth) / 2), behavior: reduced ? "instant" : "smooth" });
  }, [active, reduced]);

  return <div id="domains" ref={region} className={`pf-domain-showcase${ready ? " is-enhanced" : ""}${visible ? " is-in-view" : ""}${canRotate ? " is-rotating" : ""}`} role="region" aria-roledescription="carousel" aria-label={ar?"الأعمال حسب المجال":"Work by domain"}
    onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false); }}>
    <div className="pf-domain-classification">
      <div className="pf-domain-classification-head"><span>{ar?"مجالات العمل":"Work fields"}</span><Link href={localePath("/domains/",locale)}>{ar?"كل المجالات":"All domains"} <span aria-hidden="true">↗</span></Link></div>
      <div ref={railRef} className="pf-domain-compass" aria-label={ar?"اختر مجالًا":"Choose a domain"}>
      {slides.map((slide, i) => <button key={slide.slug} type="button" disabled={!ready} aria-label={`${ar?"عرض":"Show"} ${slide.name}`} aria-current={i === active ? "true" : undefined} onClick={() => go(i, true)}><span className="pf-domain-glyph"><DomainGlyph slug={slide.slug} /></span><span className="pf-domain-field-name">{slide.name}</span><span className="pf-domain-field-arrow" aria-hidden="true">↗</span></button>)}
      </div>
    </div>
    <div ref={track} className="pf-domain-track" onScroll={() => {
      const element = track.current;
      if (!element) return;
      const first = element.children[0] as HTMLElement;
      let closest = 0, distance = Infinity;
      [...element.children].forEach((child, i) => { const value = Math.abs((child as HTMLElement).offsetLeft - first.offsetLeft - element.scrollLeft); if (value < distance) { closest = i; distance = value; } });
      setActive(closest);
    }} onPointerDown={() => setPlaying(false)} onKeyDown={event => { if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); go(active + (event.key === "ArrowRight" ? 1 : -1), true); } }}>
      {slides.map((slide, i) => <article key={slide.slug} className={`pf-domain-slide${active === i ? " is-active" : ""}`} role="group" aria-roledescription="slide" aria-label={`${i + 1} ${ar?"من":"of"} ${slides.length}: ${slide.name}`}>
        <div className="pf-domain-story">
          <span className="au-kicker">✦ {slide.name}</span>
          <h3>{slide.headline}</h3>
          <p>{slide.description}</p>
          {slide.examples.length > 0 && <ul className="pf-domain-project-links" aria-label={ar?"مشاريع أملكها":"Named owned work"}>{slide.examples.map(example => <li key={example.href}><Link href={example.href}>{example.name} <span aria-hidden="true">↗</span></Link></li>)}</ul>}
          <Link className="au-btn" href={localePath(`/domains/${slide.slug}/`,locale)} data-cta={`spotlight ${slide.slug}`}>{ar?"استكشف":"Explore"} {slide.name.toLowerCase()}</Link>
        </div>
        <figure className="pf-domain-scene">
          <div className="pf-domain-image-frame"><img src={slide.image} alt={slide.imageAlt} srcSet={slide.image.endsWith("-800.webp") ? `${slide.image} 800w, ${slide.image.replace("-800.webp", "-1600.webp")} 1600w` : undefined} sizes="(min-width: 1101px) 460px, (min-width: 761px) 48vw, 90vw" width={1200} height={750} loading="lazy" decoding="async" /></div>
          <figcaption>{slide.imageLabel}</figcaption>
          <svg className="pf-domain-lamp" viewBox="12 35 40 19" fill="none" aria-hidden="true"><path d="M17 44c3 0 5-2 9-2h13c2 0 3-2 6-3 2-.6 3 .5 2 1.6L44 44c-1 2-3 4-6 4H28c-3 0-4-1-6-1h-3c-1.5 0-3-.8-2-3z" fill="currentColor"/><path d="M27 42c0-2 3-3 6-3s5 1 5 3" stroke="currentColor" strokeWidth="2"/><rect x="26" y="48" width="12" height="3" rx="1.5" fill="currentColor"/></svg>
        </figure>
      </article>)}
    </div>
    <div className="pf-domain-controls" role="group" aria-label={ar?"التحكم في العرض":"Showcase playback"}>
      <div className="pf-domain-control-buttons">
        <button className="pf-domain-control" type="button" disabled={!ready} aria-label={ar?"المجال السابق":"Previous domain"} title={ar?"المجال السابق":"Previous domain"} onClick={() => go(active - 1, true)}><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m14 5-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></button>
        <button className="pf-domain-control pf-domain-play" type="button" onClick={() => { setPlaying(value => !value); setFocused(false); }} disabled={!ready || reduced} aria-label={reduced ? (ar?"التدوير متوقف":"Rotation off") : playing ? (ar?"إيقاف التدوير":"Pause rotation") : (ar?"بدء التدوير":"Play rotation")} title={reduced ? (ar?"الحركة المخفضة: التدوير متوقف":"Reduced motion: rotation off") : playing ? (ar?"إيقاف التدوير":"Pause rotation") : (ar?"بدء التدوير":"Play rotation")}><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">{playing && !reduced ? <><rect x="7" y="5" width="3" height="14" rx="1" fill="currentColor"/><rect x="14" y="5" width="3" height="14" rx="1" fill="currentColor"/></> : <path d="m8 4 12 8-12 8Z" fill="currentColor"/>}</svg></button>
        <button className="pf-domain-control" type="button" disabled={!ready} aria-label={ar?"المجال التالي":"Next domain"} title={ar?"المجال التالي":"Next domain"} onClick={() => go(active + 1, true)}><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m10 5 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></button>
      </div>
      <span className="pf-domain-position">{String(active + 1).padStart(2, "0")} <span>/ {String(slides.length).padStart(2, "0")}</span></span>
      <div className="pf-domain-meter" aria-hidden="true">{slides.map((slide, i) => <span key={slide.slug} className={i === active ? "is-current" : i < active ? "is-past" : undefined} />)}</div>
    </div>
    <p className="pf-domain-announcement" aria-live="polite" aria-atomic="true">{announcement}</p>
  </div>;
}
