export const siteUrl = "https://jonathanolivos.dev";
export const email = "jonathanolivosdev@gmail.com";
export const linkedIn = "https://www.linkedin.com/in/jonathan-olivos/";
export const gitHub = "https://github.com/papitapapita";
export const youTube = "https://www.youtube.com/@JonathanDev-j2p";
export const miRedControl = "https://miredcontrol.com";

export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];

export const routes = [
  "/",
  "/resume",
  "/work",
  "/work/mi-red-control",
  "/services",
  "/contact",
] as const;
export type Route = (typeof routes)[number];

// English lives at the root and Spanish under /es
export function localePath(locale: Locale, path: string): string {
  if (locale === "en") return path;
  return path === "/" ? "/es" : `/es${path}`;
}

export function absoluteUrl(locale: Locale, path: string): string {
  const localized = localePath(locale, path);
  return `${siteUrl}${localized === "/" ? "/" : `${localized}/`}`;
}
