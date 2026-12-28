import { pageMetadata } from "@/content";
import { Services } from "@/views/Services";

export const metadata = pageMetadata("es", "/services");

export default function Page() {
  return <Services locale="es" />;
}
