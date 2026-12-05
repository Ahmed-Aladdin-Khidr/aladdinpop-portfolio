import Link from "next/link";
import { buttonClass } from "@/components/ui";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1120px] px-4 py-24">
      <h1 className="text-[clamp(2.25rem,5vw,3.25rem)] font-bold">Page not found</h1>
      <p className="mt-4 text-muted">That page doesn&apos;t exist, or it moved.</p>
      <Link href="/" className={`${buttonClass.primary} mt-8`}>
        Back to home
      </Link>
    </div>
  );
}
