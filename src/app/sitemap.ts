import type { MetadataRoute } from "next";
import { absoluteUrl, locales, routes } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap((route) =>
    locales.map((locale) => ({
      url: absoluteUrl(locale, route),
      alternates: {
        languages: {
          en: absoluteUrl("en", route),
          es: absoluteUrl("es", route),
        },
      },
    }))
  );
}
