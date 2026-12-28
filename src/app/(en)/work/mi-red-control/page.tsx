import { pageMetadata } from "@/content";
import { CaseStudy } from "@/views/CaseStudy";

export const metadata = pageMetadata("en", "/work/mi-red-control");

export default function Page() {
  return <CaseStudy locale="en" />;
}
