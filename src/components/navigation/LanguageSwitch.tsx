"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/content/site";
import { alternatePath } from "./navLinks";

export function LanguageSwitch({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const pathname = usePathname();
  const other = locale === "en" ? "es" : "en";

  return (
    // Each language has its own <html lang>, so this is a full page load
    <a
      href={alternatePath(locale, pathname)}
      hrefLang={other}
      lang={other}
      aria-label={`${other.toUpperCase()}: ${label}`}
      className="flex items-center justify-center h-11 min-w-11 px-3 rounded-full border border-white/40 text-sm font-semibold hover:border-accent hover:text-accent transition-colors"
    >
      {other.toUpperCase()}
    </a>
  );
}
