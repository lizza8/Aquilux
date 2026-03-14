"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

import { DepthMeter } from "@/components/ui/DepthMeter";
import { GlassButton } from "@/components/ui/GlassButton";

const depthStops = [
  { depth: "10m", title: "Surface Glow", copy: "Sunlight fractures into crystalline ribbons." },
  { depth: "120m", title: "Twilight Veil", copy: "Ambient blues deepen and the hull hums softly." },
  { depth: "320m", title: "Midnight Pressure", copy: "Bioluminescence becomes the guiding light." },
  { depth: "680m", title: "Abyssal Calm", copy: "Silence, slow currents, and velvet darkness." },
  { depth: "1000m", title: "Trench Palace", copy: "Absolute stillness with palace-grade comfort." }
];

export default function DepthsPage() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const surfaceOpacity = useTransform(scrollYProgress, [0, 0.4], [0.6, 0]);
  const abyssOpacity = useTransform(scrollYProgress, [0.2, 1], [0, 0.7]);

  return (
    <div className="relative px-6 pb-24 pt-10 sm:px-10 lg:px-16">
      <motion.div
        className="pointer-events-none fixed inset-0 -z-10"
        style={{ opacity: surfaceOpacity }}
      >
        <div className="h-full w-full bg-[radial-gradient(circle_at_20%_10%,rgba(0,229,255,0.35),transparent_55%)]" />
      </motion.div>
      <motion.div
        className="pointer-events-none fixed inset-0 -z-10"
        style={{ opacity: abyssOpacity }}
      >
        <div className="h-full w-full bg-[radial-gradient(circle_at_70%_80%,rgba(3,8,20,0.9),transparent_60%)]" />
      </motion.div>

      <section className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.45em] text-white/60">AQUILUX DEPTHS</p>
          <h1 className="luxury-title text-4xl accent-gradient sm:text-5xl">Immersive descent.</h1>
          <p className="text-white/70">
            Track your depth from the first caustic shimmer to the thousand-meter palace. Lighting
            and acoustics shift to match the ocean’s pressure.
          </p>
          <div className="flex flex-wrap gap-4">
            <GlassButton href="/fleet" size="lg">
              Configure Yacht
            </GlassButton>
            <GlassButton href="/residences" size="lg">
              Explore Residences
            </GlassButton>
          </div>
        </div>
        <div className="lg:justify-self-end">
          <DepthMeter />
        </div>
      </section>

      <section className="mt-20 grid gap-8">
        {depthStops.map((stop, index) => (
          <motion.div
            key={stop.depth}
            className="glass-panel panel-sheen rounded-3xl p-6 sm:p-8"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: index * 0.05 }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.3em] text-white/50">{stop.depth}</span>
              <span className="text-xs uppercase tracking-[0.3em] text-electric-cyan">Depth</span>
            </div>
            <h2 className="mt-4 text-2xl text-white">{stop.title}</h2>
            <p className="mt-3 text-white/70">{stop.copy}</p>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
