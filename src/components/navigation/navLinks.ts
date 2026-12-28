import type { Content } from "@/content/en";
import { localePath, type Locale, type Route } from "@/content/site";

const items: { key: Exclude<keyof Content["nav"], "hire">; route: Route }[] = [
  { key: "home", route: "/" },
  { key: "resume", route: "/resume" },
  { key: "work", route: "/work" },
  { key: "services", route: "/services" },
  { key: "contact", route: "/contact" },
];

export function getNavLinks(locale: Locale, nav: Content["nav"]) {
  return items.map(({ key, route }) => ({
    name: nav[key],
    path: localePath(locale, route),
    isHome: route === "/",
  }));
}

export type NavLink = ReturnType<typeof getNavLinks>[number];

function normalize(pathname: string) {
  return pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
}

export function isActive(link: NavLink, pathname: string) {
  const current = normalize(pathname);
  return (
    current === link.path ||
    (!link.isHome && current.startsWith(`${link.path}/`))
  );
}

// Same page in the other language
export function alternatePath(locale: Locale, pathname: string) {
  const current = normalize(pathname);
  if (locale === "en") return localePath("es", current);
  return current.replace(/^\/es/, "") || "/";
}
