import { pageMetadata } from "@/content";
import { Contact } from "@/views/Contact";

export const metadata = pageMetadata("en", "/contact");

export default function Page() {
  return <Contact locale="en" />;
}
