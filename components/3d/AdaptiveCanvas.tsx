"use client";

import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor, OrbitControls } from "@react-three/drei";
import { ReactNode, Suspense, useEffect, useMemo, useState } from "react";
import FallbackGlow from "./FallbackGlow";
import { GlassOrbSpinner } from "@/components/ui/GlassOrbSpinner";
import { getDeviceProfile } from "@/lib/deviceUtils";

type AdaptiveCanvasProps = {
  children: ReactNode;
  className?: string;
  reducedMotion?: boolean;
  enableControls?: boolean;
  onQualityChange?: (quality: number) => void;
};

export default function AdaptiveCanvas({
  children,
  className,
  reducedMotion,
  enableControls = false,
  onQualityChange,
}: AdaptiveCanvasProps) {
  const [quality, setQuality] = useState(1);
  const [lowPower, setLowPower] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const memory = typeof navigator !== "undefined" ? navigator.deviceMemory : 8;
    const cores = typeof navigator !== "undefined" ? navigator.hardwareConcurrency : 8;
    const lowPowerDevice = (memory ?? 8) <= 4 || (cores ?? 8) <= 4;
    setLowPower(lowPowerDevice);
    setIsMobile(getDeviceProfile().isMobile);
  }, []);

  useEffect(() => {
    onQualityChange?.(quality);
  }, [quality, onQualityChange]);

  const dpr = useMemo(() => {
    if (lowPower || isMobile) return 1;
    return quality >= 1 ? [1.2, 1.8] : [1, 1.3];
  }, [lowPower, quality, isMobile]);

  if (reducedMotion || lowPower) {
    return (
      <FallbackGlow
        className={className}
      />
    );
  }

  return (
    <div className={className}>
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0, 6], fov: 45 }}
        shadows={!isMobile}
        gl={{ antialias: !lowPower, powerPreference: "high-performance", alpha: true }}
      >
        <PerformanceMonitor
          onDecline={() => setQuality(0.7)}
          onIncline={() => setQuality(1)}
        />
        <Suspense fallback={<GlassOrbSpinner />}>{children}</Suspense>
        {enableControls && (
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            enableDamping
            dampingFactor={0.08}
            autoRotate={!isMobile}
            autoRotateSpeed={0.5}
          />
        )}
      </Canvas>
    </div>
  );
}
