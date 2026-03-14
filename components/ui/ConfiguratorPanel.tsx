"use client";

import { useState } from "react";
import { GlassButton } from "@/components/ui/GlassButton";

const hullOptions = [
  { name: "Abyss Obsidian", value: "#0b1020" },
  { name: "Pearl Current", value: "#e7f3ff" },
  { name: "Cyan Mirage", value: "#00e5ff" }
];

const interiorOptions = [
  { name: "Coral Atelier", value: "#ff3b7a" },
  { name: "Satin Drift", value: "#f2efe8" },
  { name: "Midnight Lounge", value: "#101624" }
];

export function ConfiguratorPanel() {
  const [hull, setHull] = useState(hullOptions[0]);
  const [interior, setInterior] = useState(interiorOptions[0]);

  return (
    <div className="glass-panel rounded-3xl p-6 text-white/80">
      <h3 className="text-lg font-semibold text-white">Configure your vessel</h3>
      <p className="mt-2 text-sm text-white/60">
        Select hull finish, interior ambiance, and signature glow for your AQUILUX.
      </p>
      <div className="mt-6 space-y-3">
        <p className="text-xs uppercase tracking-[0.3em] text-white/50">Hull finish</p>
        {hullOptions.map((option) => (
          <button
            key={option.name}
            type="button"
            onClick={() => setHull(option)}
            className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-sm transition ${
              hull.name === option.name
                ? "border-electric-cyan/70 bg-electric-cyan/10"
                : "border-white/10 bg-white/5"
            }`}
          >
            <span>{option.name}</span>
            <span
              className="h-4 w-4 rounded-full"
              style={{ backgroundColor: option.value }}
            />
          </button>
        ))}
      </div>
      <div className="mt-6 space-y-3">
        <p className="text-xs uppercase tracking-[0.3em] text-white/50">Interior mood</p>
        {interiorOptions.map((option) => (
          <button
            key={option.name}
            type="button"
            onClick={() => setInterior(option)}
            className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-sm transition ${
              interior.name === option.name
                ? "border-coral-blush/70 bg-coral-blush/10"
                : "border-white/10 bg-white/5"
            }`}
          >
            <span>{option.name}</span>
            <span
              className="h-4 w-4 rounded-full"
              style={{ backgroundColor: option.value }}
            />
          </button>
        ))}
      </div>
      <div className="mt-6">
        <GlassButton fullWidth>Save Configuration</GlassButton>
      </div>
    </div>
  );
}
