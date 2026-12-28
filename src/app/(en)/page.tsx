import { pageMetadata } from "@/content";
import { Home } from "@/views/Home";

export const metadata = pageMetadata("en", "/");

export default function Page() {
  return <Home locale="en" />;
}
