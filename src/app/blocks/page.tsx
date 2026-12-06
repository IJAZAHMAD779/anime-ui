import { permanentRedirect } from "next/navigation";

export default function BlocksRedirect() {
  permanentRedirect("/pages");
}
