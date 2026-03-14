"use client";

import { motion, useReducedMotion } from "framer-motion";

import { VillaScene } from "@/components/3d/VillaScene";
import { GlassButton } from "@/components/ui/GlassButton";

const amenities = [
  "Panoramic domes with adaptive light diffusion.",
  "Private spa and wellness bays with saltwater therapy.",
  "Silent service corridors for uninterrupted rest.",
  "Curated marine life observatories and lounges."
];

export default function ResidencesPage() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="px-6 pb-24 pt-10 sm:px-10 lg:px-16">
      <section className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.45em] text-white/60">AQUILUX RESIDENCES</p>
          <h1 className="luxury-title text-4xl accent-gradient sm:text-5xl">
            Underwater villa suites.
          </h1>
          <p className="text-white/70">
            Private residences designed for extended ocean stays. Orbit on desktop, swipe on mobile,
            and walk through layered glass lounges.
          </p>
          <div className="flex flex-wrap gap-4">
            <GlassButton href="/fleet" size="lg">
              Pair with Yacht
            </GlassButton>
            <GlassButton href="/depths" size="lg">
              View Depths
            </GlassButton>
          </div>
        </div>
        <div className="relative h-[420px] overflow-hidden rounded-3xl glass-panel sm:h-[520px]">
          <VillaScene />
          <div className="absolute inset-0 dof-blur" />
        </div>
      </section>

      <section className="mt-20 grid gap-6 lg:grid-cols-2">
        <motion.div
          className="glass-panel panel-sheen rounded-3xl p-6 sm:p-8"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl text-white">Walkthrough Highlights</h2>
          <p className="mt-3 text-white/70">
            Each villa combines pressure-balanced suites with panoramic observatories. The
            walkthrough experience shifts lighting as you orbit through each chamber.
          </p>
          <div className="mt-6 grid gap-3">
            {amenities.map((item) => (
              <div key={item} className="panel-sheen rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70">
                {item}
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div
          className="glass-panel panel-sheen rounded-3xl p-6 sm:p-8"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h2 className="text-2xl text-white">Residence Program</h2>
          <p className="mt-3 text-white/70">
            Reserve a private villa on demand or pair with a fleet configuration for extended
            travel. Suites include personal marine pilots and a dedicated residence steward.
          </p>
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/70">
            Next availability: Winter 2027 · Limited residences per coastline.
          </div>
        </motion.div>
      </section>
    </div>
  );
}
