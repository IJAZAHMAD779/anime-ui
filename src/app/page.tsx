import { LandingClient } from "@/components/LandingClient";
import { Footer } from "@/components/Footer";
import { FeaturedComponents } from "@/components/home/FeaturedComponents";
import { TechStack } from "@/components/home/TechStack";
import { Faq } from "@/components/home/Faq";

export default function HomePage() {
  return (
    <LandingClient>
      <FeaturedComponents />
      <TechStack />
      <Faq />
      <Footer />
    </LandingClient>
  );
}
