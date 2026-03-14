"use client";

import { useEffect, useMemo, useState } from "react";
import { ParallaxLayer } from "@/components/scroll/ParallaxLayer";
import { BubbleField } from "./BubbleField";
import { CausticsOverlay } from "./CausticsOverlay";
import { LightRays } from "./LightRays";

export function UnderwaterAtmosphere() {
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const update = () => {
      setIsMobile(window.innerWidth < 768);
      setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    };
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  const bubbleDensity = useMemo(() => (isMobile ? 0.6 : 1), [isMobile]);

  return (
    <>
      <div className="ocean-veil" aria-hidden="true" />
      <CausticsOverlay />
      {!isMobile && <LightRays />}
      <BubbleField density={bubbleDensity} staticMode={isMobile} reducedMotion={reducedMotion} />
      {isMobile && (
        <>
          <ParallaxLayer offset={60} className="pointer-events-none fixed inset-0 -z-10">
            <div className="h-full w-full bg-[radial-gradient(circle_at_30%_20%,rgba(0,229,255,0.18),transparent_55%)]" />
          </ParallaxLayer>
          <ParallaxLayer offset={90} className="pointer-events-none fixed inset-0 -z-20">
            <div className="h-full w-full bg-[radial-gradient(circle_at_70%_60%,rgba(255,59,122,0.18),transparent_60%)]" />
          </ParallaxLayer>
        </>
      )}
    </>
  );
}
