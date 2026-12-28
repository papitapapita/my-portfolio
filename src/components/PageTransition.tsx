"use client";

import { usePathname } from "next/navigation";
import { Stairs } from "./Stairs";

// The animations are plain CSS so they start with the first paint instead of
// waiting for JavaScript. The key replays them on every page change.
export function PageTransition({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  return (
    <div key={pathname}>
      <Stairs />
      <main id="content" tabIndex={-1} className="page-enter outline-none">
        {children}
      </main>
    </div>
  );
}
