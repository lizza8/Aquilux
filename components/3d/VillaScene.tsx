"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import AdaptiveCanvas from "@/components/3d/AdaptiveCanvas";

export function VillaScene() {
  const reduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < 768);
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <AdaptiveCanvas className="h-full w-full" reducedMotion={reduceMotion} enableControls>
      <color attach="background" args={["#02040f"]} />
      <fog attach="fog" args={["#02040f", 6, 14]} />
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#00e5ff" />
      <pointLight position={[-4, 3, -2]} intensity={0.9} color="#ff3b7a" />
      <group position={[0, -0.6, 0]}>
        <mesh>
          <boxGeometry args={[3.2, 1.4, 2.2]} />
          <meshStandardMaterial color="#0c1728" metalness={0.2} roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.9, 0.2]}>
          <boxGeometry args={[2.4, 0.6, 1.8]} />
          <meshStandardMaterial color="#0f2236" metalness={0.3} roughness={0.4} />
        </mesh>
        <mesh position={[0.6, 0.2, 1.1]}>
          <boxGeometry args={[1.2, 0.8, 0.2]} />
          <meshPhysicalMaterial
            color="#eaf4ff"
            transmission={0.9}
            thickness={1}
            roughness={0.1}
            opacity={0.6}
            transparent
          />
        </mesh>
        <mesh position={[-0.6, 0.2, 1.1]}>
          <boxGeometry args={[1.2, 0.8, 0.2]} />
          <meshPhysicalMaterial
            color="#eaf4ff"
            transmission={0.9}
            thickness={1}
            roughness={0.1}
            opacity={0.6}
            transparent
          />
        </mesh>
      </group>
      {!isMobile && (
        <mesh position={[0, -1.1, 0]}>
          <circleGeometry args={[6, 64]} />
          <meshStandardMaterial color="#07101d" metalness={0.1} roughness={0.9} />
        </mesh>
      )}
    </AdaptiveCanvas>
  );
}
