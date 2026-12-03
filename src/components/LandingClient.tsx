"use client";

import { ReactNode, useCallback, useState } from "react";
import { LoaderCurtain } from "./LoaderCurtain";
import { HeroStage } from "./HeroStage";
import { VelocityMarquee } from "./VelocityMarquee";
import { StudioFlipSection } from "./StudioFlipSection";

export function LandingClient({ children }: { children: ReactNode }) {
  const [heroReady, setHeroReady] = useState(false);
  const [enterSignal, setEnterSignal] = useState(false);

  const handleReady = useCallback(() => setHeroReady(true), []);
  const handleWipeStart = useCallback(() => setEnterSignal(true), []);

  return (
    <main className="bg-[#f4f7fb] text-[#111418]">
      <LoaderCurtain ready={heroReady} onWipeStart={handleWipeStart} />

      <HeroStage enterSignal={enterSignal} onReady={handleReady} />

      <VelocityMarquee />

      <StudioFlipSection />

      {children}
    </main>
  );
}
