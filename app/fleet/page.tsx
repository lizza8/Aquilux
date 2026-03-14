"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { ConfiguratorPanel } from "@/components/ui/ConfiguratorPanel";
import { GlassButton } from "@/components/ui/GlassButton";

export default function FleetPage() {
  const reduceMotion = useReducedMotion();
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragging = useRef(false);
  const lastX = useRef(0);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    setIsDragging(true);
    lastX.current = event.clientX;
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    const delta = event.clientX - lastX.current;
    lastX.current = event.clientX;
    setRotation((prev) => prev + delta * 0.6);
  };

  const onPointerUp = () => {
    dragging.current = false;
    setIsDragging(false);
  };

  return (
    <div className="px-6 pb-24 pt-10 sm:px-10 lg:px-16">
      <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.45em] text-white/60">AQUILUX FLEET</p>
          <h1 className="luxury-title text-4xl accent-gradient sm:text-5xl">Design the hull.</h1>
          <p className="text-white/70">
            Select hull and interior finishes, then spin the vessel to explore every contour. The
            configurator responds to touch for a full 360° experience.
          </p>
          <div className="flex flex-wrap gap-4">
            <GlassButton size="lg">Request Sea Trial</GlassButton>
            <GlassButton size="lg" href="/depths">
              Explore Depths
            </GlassButton>
          </div>
        </div>
        <div className="glass-panel rounded-3xl p-6">
          <ConfiguratorPanel />
        </div>
      </section>

      <section className="mt-20 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          className="panel-sheen relative h-[420px] rounded-3xl border border-white/10 bg-gradient-to-br from-[#07121f] via-[#0b1a2e] to-[#02040f] p-6"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          style={{ touchAction: "none" }}
        >
          <div className="absolute right-6 top-6 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/70">
            Drag to rotate
          </div>
          <div className="flex h-full items-center justify-center">
            <div
              className="relative h-40 w-80 rounded-[999px] border border-electric-cyan/40 bg-gradient-to-r from-[#0b1424] via-[#0f1d33] to-[#07101c] shadow-[0_0_60px_rgba(0,229,255,0.25)] accent-border"
              style={{
                transform: `perspective(800px) rotateY(${rotation}deg)`,
                transition: isDragging ? "none" : "transform 0.6s ease"
              }}
            >
              <div className="absolute left-6 top-4 h-12 w-12 rounded-full border border-white/30 bg-white/10" />
              <div className="absolute right-8 bottom-6 h-5 w-28 rounded-full border border-coral-blush/40 bg-coral-blush/10" />
              <div className="absolute inset-0 rounded-[999px] border border-white/10" />
            </div>
          </div>
        </motion.div>
        <div className="space-y-4">
          <h2 className="text-2xl text-white">Signature Series</h2>
          <p className="text-white/70">
            Choose from three silhouette families: Meridian, Abyssal, and Palatial. Each hull
            integrates ambient light channels and panoramic viewing domes.
          </p>
          <div className="grid gap-3">
            {["Meridian 120", "Abyssal 180", "Palatial 300"].map((item) => (
              <div key={item} className="panel-sheen rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
