"use client";

import { Stars } from "@react-three/drei";

export function SkyEnvironment() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 6, 6]} intensity={1.4} />
      <pointLight position={[-4, -2, -4]} intensity={0.6} color="#9D4EDD" />
      <Stars
        radius={80}
        depth={50}
        count={1200}
        factor={2}
        saturation={0.5}
        fade
      />
    </>
  );
}
