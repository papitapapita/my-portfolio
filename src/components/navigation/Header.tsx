import Link from "next/link";
import { getContent } from "@/content";
import { localePath, type Locale } from "@/content/site";
import { LanguageSwitch } from "./LanguageSwitch";
import { MobileNav } from "./MobileNav";
import { Nav } from "./Nav";
import { getNavLinks } from "./navLinks";

export function Header({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const links = getNavLinks(locale, content.nav);

  return (
    <header className="container flex items-center justify-between mx-auto px-6 xl:px-8 py-8">
      <Link
        href={localePath(locale, "/")}
        aria-label={`Jonathan. ${content.homeLabel}`}
        className="text-3xl xl:text-4xl font-semibold"
      >
        Jonathan<span className="text-accent">.</span>
      </Link>

      <div className="flex items-center gap-4 xl:gap-8">
        <div className="hidden xl:block">
          <Nav
            links={links}
            label={content.mainNav}
            hire={content.nav.hire}
            newTab={content.newTab}
          />
        </div>
        <LanguageSwitch locale={locale} label={content.switchLanguage} />
        <div className="xl:hidden flex">
          <MobileNav
            links={links}
            label={content.mainNav}
            hire={content.nav.hire}
            newTab={content.newTab}
            openMenu={content.openMenu}
            closeMenu={content.closeMenu}
            menuTitle={content.menuTitle}
          />
        </div>
      </div>
    </header>
  );
}
