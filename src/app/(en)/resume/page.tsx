import { pageMetadata } from "@/content";
import { Resume } from "@/views/Resume";

export const metadata = pageMetadata("en", "/resume");

export default function Page() {
  return <Resume locale="en" />;
}
