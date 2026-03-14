"use client";

import { AdaptiveCanvas } from "@/components/3d/AdaptiveCanvas";
import { PodModel } from "@/components/3d/PodModel";
import { SkyEnvironment } from "@/components/3d/SkyEnvironment";
import { ConfiguratorPanel } from "@/components/ui/ConfiguratorPanel";
import { GlassButton } from "@/components/ui/GlassButton";

export default function ModelsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 pb-24">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-electric-cyan/70">Models</p>
            <h1 className="mt-3 text-4xl font-[var(--font-orbitron)] text-white">Signature Series</h1>
            <p className="mt-4 text-white/70">
              Configure materials, trims, and illumination with adaptive detail based on device performance.
            </p>
          </div>
          <div className="relative h-[380px] rounded-3xl glass-panel">
            <AdaptiveCanvas className="absolute inset-0">
              <SkyEnvironment />
              <PodModel accentColor="#9D4EDD" />
            </AdaptiveCanvas>
          </div>
        </div>
        <div className="space-y-6">
          <ConfiguratorPanel />
          <GlassButton href="/reserve" fullWidth>
            Reserve this model
          </GlassButton>
        </div>
      </div>
    </div>
  );
}
