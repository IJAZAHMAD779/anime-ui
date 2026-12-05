import { LandingClient } from "@/components/LandingClient";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FeaturedComponents } from "@/components/home/FeaturedComponents";
import { TechStack } from "@/components/home/TechStack";
import { Faq } from "@/components/home/Faq";
import { Reviews } from "@/components/home/Reviews";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <LandingClient>
        <FeaturedComponents />
        <TechStack />
        <Faq />
        <Reviews />
        <Footer />
      </LandingClient>
    </>
  );
}
