import { pageMetadata } from "@/content";
import { Home } from "@/views/Home";

export const metadata = pageMetadata("es", "/");

export default function Page() {
  return <Home locale="es" />;
}
