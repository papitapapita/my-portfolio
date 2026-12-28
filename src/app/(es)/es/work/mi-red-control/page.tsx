import { pageMetadata } from "@/content";
import { CaseStudy } from "@/views/CaseStudy";

export const metadata = pageMetadata("es", "/work/mi-red-control");

export default function Page() {
  return <CaseStudy locale="es" />;
}
