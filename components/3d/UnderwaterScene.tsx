"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import AdaptiveCanvas from "@/components/3d/AdaptiveCanvas";
import { SubYacht } from "@/components/3d/SubYacht";
import { MarineLife } from "@/components/3d/MarineLife";

export function UnderwaterScene() {
  const reduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < 768);
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <AdaptiveCanvas className="h-full w-full" reducedMotion={reduceMotion}>
      <color attach="background" args={["#02040f"]} />
      <fog attach="fog" args={["#02040f", 6, 12]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 6, 2]} intensity={1.2} color="#8fe9ff" />
      <spotLight
        position={[-6, 8, 6]}
        angle={0.5}
        intensity={isMobile ? 0.8 : 1.6}
        penumbra={0.6}
        color="#00e5ff"
        castShadow={!isMobile}
        shadow-mapSize-width={isMobile ? 512 : 1024}
        shadow-mapSize-height={isMobile ? 512 : 1024}
      />
      <SubYacht accent={isMobile ? "#7fe5ff" : "#00e5ff"} />
      {!isMobile && <MarineLife count={36} />}
    </AdaptiveCanvas>
  );
}
