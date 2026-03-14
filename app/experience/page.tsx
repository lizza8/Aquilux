"use client";

import { motion } from "framer-motion";
import { useState } from "react";

import { AdaptiveCanvas } from "@/components/3d/AdaptiveCanvas";
import { PodModel } from "@/components/3d/PodModel";
import { SkyEnvironment } from "@/components/3d/SkyEnvironment";
import { TelemetryHUD } from "@/components/ui/TelemetryHUD";

export default function ExperiencePage() {
  const [velocity, setVelocity] = useState(420);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 pb-24">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.4em] text-electric-cyan/70">Flight Simulator</p>
          <h1 className="text-4xl font-[var(--font-orbitron)] text-white">Pilot the sky pod</h1>
          <p className="text-white/70">
            Drag or swipe to steer. The telemetry HUD adapts in real time, keeping your journey perfectly tuned.
          </p>
          <TelemetryHUD altitude={2840} speed={velocity} status="Auto" />
        </div>

        <motion.div
          drag
          dragConstraints={{ left: -40, right: 40, top: -30, bottom: 30 }}
          onDrag={(event, info) => {
            setVelocity(420 + Math.round(info.point.x / 4));
          }}
          className="relative h-[420px] rounded-3xl glass-panel"
        >
          <AdaptiveCanvas className="absolute inset-0">
            <SkyEnvironment />
            <PodModel accentColor="#00F5FF" />
          </AdaptiveCanvas>
        </motion.div>
      </div>
    </div>
  );
}
