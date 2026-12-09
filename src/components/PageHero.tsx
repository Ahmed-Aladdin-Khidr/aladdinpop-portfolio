import type { ReactNode } from "react";

export function PageHero({ kicker, title, lead, children }: { kicker: string; title: ReactNode; lead?: ReactNode; children?: ReactNode }) {
  return (
    <section className="au-hero pf-page-hero">
      <div className="au-stars" />
      <div className="au-stars s2" />
      <div className="au-moon" />
      <div className="au-tent-bottom" aria-hidden="true" />
      <div className="au-wrap">
        <span className="au-kicker">✦ {kicker}</span>
        <h1>{title}</h1>
        {lead && <p className="au-lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
