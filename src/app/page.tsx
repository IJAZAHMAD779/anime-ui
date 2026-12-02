import { LandingClient } from "@/components/LandingClient";
import { getCategories } from "@/lib/registry";

export default function HomePage() {
  const categories = getCategories();
  return <LandingClient categories={categories} />;
}
