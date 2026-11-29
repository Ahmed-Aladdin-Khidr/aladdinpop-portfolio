import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ahmed Aladdin — Full-Stack Software Engineer",
  description: "Laravel, React, Next.js and WordPress projects built and deployed in public.",
  metadataBase: new URL("https://aladdinpop.com"),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://aladdinpop.com",
    title: "Ahmed Aladdin — Full-Stack Software Engineer",
    description: "Laravel, React, Next.js and WordPress projects built and deployed in public.",
  },
  twitter: { card: "summary" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-zinc-900 antialiased dark:bg-zinc-950 dark:text-zinc-100">
        {children}
      </body>
    </html>
  );
}
