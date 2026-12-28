import { pageMetadata } from "@/content";
import { Work } from "@/views/Work";

export const metadata = pageMetadata("en", "/work");

export default function Page() {
  return <Work locale="en" />;
}
