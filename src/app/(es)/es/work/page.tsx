import { pageMetadata } from "@/content";
import { Work } from "@/views/Work";

export const metadata = pageMetadata("es", "/work");

export default function Page() {
  return <Work locale="es" />;
}
