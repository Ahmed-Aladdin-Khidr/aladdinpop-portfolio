import Link from "next/link";
import { PageHero } from "@/components/PageHero";
export default function NotFound() {
  return (
    <PageHero
      kicker="404"
      title="لم يتم العثور على الصفحة"
      lead="قد يكون الرابط تغير أو أن الصفحة غير موجودة."
    >
      <p className="pf-cta">
        <Link className="au-btn" href="/ar/">
          العودة إلى الرئيسية
        </Link>
      </p>
    </PageHero>
  );
}
