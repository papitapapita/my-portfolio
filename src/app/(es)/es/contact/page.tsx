import { pageMetadata } from "@/content";
import { Contact } from "@/views/Contact";

export const metadata = pageMetadata("es", "/contact");

export default function Page() {
  return <Contact locale="es" />;
}
