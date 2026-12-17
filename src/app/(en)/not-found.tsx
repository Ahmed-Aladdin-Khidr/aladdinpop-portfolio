import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <PageHero kicker="404" title={<>Page <span className="au-gt">not found</span></>} lead="That page does not exist, or it moved.">
      <p className="pf-cta">
        <Link className="au-btn" href="/">Back to home</Link>
      </p>
    </PageHero>
  );
}
