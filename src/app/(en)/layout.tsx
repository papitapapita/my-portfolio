import "@/app/globals.css";
import { SiteShell } from "@/components/SiteShell";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
