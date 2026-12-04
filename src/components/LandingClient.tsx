"use client";

import { ReactNode, useEffect, useState } from "react";
import { HeroStage } from "./HeroStage";
import { VelocityMarquee } from "./VelocityMarquee";
import { StudioFlipSection } from "./StudioFlipSection";

export function LandingClient({ children }: { children: ReactNode }) {
  // The page is server-rendered, so there is nothing to cover while it loads.
  // Trigger the entrance choreography after the first paint instead of holding
  // the whole page behind a timed curtain.
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <main className="bg-[#f4f7fb] text-[#111418]">
      <HeroStage enterSignal={entered} />

      <VelocityMarquee />

      <StudioFlipSection />

      {children}
    </main>
  );
}
