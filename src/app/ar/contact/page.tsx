import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";
import { languageAlternates } from "@/lib/i18n/routing";
export const metadata: Metadata = {
  title: "تواصل معي",
  description:
    "ناقش موقع WordPress أو حل ويب أو تطبيق Flutter للهاتف أو سطح المكتب مع أحمد علاء الدين.",
  alternates: {
    canonical: "/ar/contact/",
    languages: languageAlternates("/contact/"),
  },
};
export default function Contact() {
  return (
    <>
      <PageHero
        kicker="تواصل"
        title="لنتحدث عن مشروعك"
        lead="أخبرني عن موقع WordPress أو حل الويب أو تطبيق Flutter الذي تحتاجه. أرد عبر البريد الإلكتروني."
      />
      <section className="au-sec" aria-label="نموذج التواصل">
        <div className="au-wrap pf-contact">
          <ContactForm locale="ar" />
          <aside className="pf-contact-side">
            <h2 className="au-sep">روابط أخرى</h2>
            <p>
              <a href={site.linkedin}>LinkedIn</a>
            </p>
            <p>
              <a href={site.github}>GitHub</a>
            </p>
            <p>
              لا ترسل كلمات مرور أو بيانات عملاء أو مرضى عبر النموذج. يمكن
              الاتفاق على قناة آمنة عند الحاجة إلى وصول تقني.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
