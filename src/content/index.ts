import type { Metadata } from "next";
import { en, type Content } from "./en";
import { es } from "./es";
import { absoluteUrl, siteUrl, type Locale, type Route } from "./site";

const contents: Record<Locale, Content> = { en, es };

export function getContent(locale: Locale): Content {
  return contents[locale];
}

export function pageMetadata(locale: Locale, route: Route): Metadata {
  const { title, description } = contents[locale].meta[route];
  const image = locale === "en" ? "/og.png" : "/og-es.png";
  const url = absoluteUrl(locale, route);

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: absoluteUrl("en", route),
        es: absoluteUrl("es", route),
        "x-default": absoluteUrl("en", route),
      },
    },
    openGraph: {
      type: "website",
      siteName: "Jonathan Olivos",
      locale: locale === "en" ? "en_US" : "es_CO",
      url,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
