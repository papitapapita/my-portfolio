"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { linkedIn } from "@/content/site";
import { Button } from "../ui/button";
import { isActive, type NavLink } from "./navLinks";

interface NavProps {
  links: NavLink[];
  label: string;
  hire: string;
  newTab: string;
}

export function Nav({ links, label, hire, newTab }: NavProps) {
  const pathname = usePathname();
  return (
    <nav className="flex place-items-center gap-8" aria-label={label}>
      {links.map((link) => {
        const active = isActive(link, pathname);
        return (
          <Link
            href={link.path}
            key={link.path}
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
  );
}
