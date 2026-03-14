"use client";

import { ConfiguratorPanel } from "@/components/ui/ConfiguratorPanel";
import { GlassButton } from "@/components/ui/GlassButton";

export default function ReservePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 pb-24">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.4em] text-electric-cyan/70">Reserve</p>
          <h1 className="text-4xl font-[var(--font-orbitron)] text-white">Secure your sky pod</h1>
          <p className="text-white/70">
            Finalize your tailored experience with priority hangar access and personal flight concierge.
          </p>
          <GlassButton href="/journal" size="lg">
            Review the journey
          </GlassButton>
        </div>
        <ConfiguratorPanel />
      </div>
    </div>
  );
}
