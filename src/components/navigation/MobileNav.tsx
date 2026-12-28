"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CiMenuFries } from "react-icons/ci";
import { linkedIn } from "@/content/site";
import { Button } from "../ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { isActive, type NavLink } from "./navLinks";

interface MobileNavProps {
  links: NavLink[];
  label: string;
  hire: string;
  newTab: string;
  openMenu: string;
  closeMenu: string;
  menuTitle: string;
}

export function MobileNav({
  links,
  label,
  hire,
  newTab,
  openMenu,
  closeMenu,
  menuTitle,
}: MobileNavProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label={openMenu}
        className="h-11 w-11 flex items-center justify-center cursor-pointer"
      >
        <CiMenuFries aria-hidden="true" className="text-[32px] text-accent" />
      </SheetTrigger>
      <SheetContent
        aria-describedby={undefined}
        closeLabel={closeMenu}
        className="flex flex-col overflow-y-auto"
      >
        <SheetTitle className="sr-only">{menuTitle}</SheetTitle>
        <nav
          aria-label={label}
          className="my-auto py-20 flex flex-col place-items-center gap-6 text-xl"
        >
          {links.map((link) => {
            const active = isActive(link, pathname);
            return (
              <Link
                href={link.path}
                key={link.path}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={clsx(
                  "font-medium hover:text-accent transition-colors",
                  active && "border-b-2 border-accent text-accent"
                )}
              >
                {link.name}
              </Link>
            );
          })}
          <Button asChild>
            <a
              href={linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${hire}: LinkedIn ${newTab}`}
            >
              {hire}
            </a>
          </Button>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
