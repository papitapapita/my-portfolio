import localFont from "next/font/local";
import { getContent } from "@/content";
import type { Locale } from "@/content/site";
import { Header } from "@/components/navigation/Header";
import { PageTransition } from "@/components/PageTransition";

const jetBrainsMono = localFont({
  src: "../fonts/JetBrainsMono-latin.woff2",
  weight: "100 800",
  display: "swap",
});

export function SiteShell({
  locale,
  children,
}: Readonly<{ locale: Locale; children: React.ReactNode }>) {
  return (
    <html lang={locale} className={jetBrainsMono.className}>
      <body className="antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-accent focus:text-primary focus:px-4 focus:py-2 focus:rounded"
        >
          {getContent(locale).skipLink}
        </a>
        <Header locale={locale} />
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
