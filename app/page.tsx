"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

import { GlassButton } from "@/components/ui/GlassButton";
import { UnderwaterScene } from "@/components/3d/UnderwaterScene";
import { FullscreenToggle } from "@/components/ui/FullscreenToggle";
import { ParallaxLayer } from "@/components/scroll/ParallaxLayer";

export default function LandingPage() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < 768);
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  const diveOffset = useTransform(
    scrollYProgress,
    [0, 1],
    [0, isMobile ? 240 : 120]
  );
  const revealInitial = reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 };
  const revealInView = reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 };

  return (
    <div className="relative px-6 pb-24 pt-8 sm:px-10 lg:px-16">
      <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs uppercase tracking-[0.45em] text-white/60">
            AQUILUX UNDERWATER YACHTS
          </p>
          <h1 className="luxury-title mt-4 text-4xl leading-tight accent-gradient sm:text-5xl lg:text-6xl">
            Where the ocean becomes your palace.
          </h1>
          <p className="mt-6 text-base text-white/70 sm:text-lg">
            Descend into a private realm of silence, light, and cinematic marine life. AQUILUX
            crafts luxury underwater yachts and residences engineered for seamless immersion.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <GlassButton href="/fleet" size="lg">
              Explore the Fleet
            </GlassButton>
            <GlassButton href="/residences" size="lg">
              View Residences
            </GlassButton>
          </div>
          {isMobile && (
            <div className="mt-6">
              <FullscreenToggle />
            </div>
          )}
        </motion.div>
        <div className="relative h-[380px] overflow-hidden rounded-3xl glass-panel sm:h-[460px]">
          <UnderwaterScene />
          <div className="absolute inset-0 dof-blur" />
        </div>
      </section>

      <section className="mt-24 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-6">
          <motion.h2
            className="luxury-title text-3xl accent-gradient sm:text-4xl"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            Dive Sequence
          </motion.h2>
          <motion.p
            className="text-white/70"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            Scroll to descend in sync with your device. On mobile, the vessel tracks your scroll
            speed for a cinematic sub descent.
          </motion.p>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                title: "Refraction Hull",
                copy: "Prismatic glazing and adaptive light chambers deliver a palace-grade glow."
              },
              {
                title: "Silent Thrust",
                copy: "Whisper-quiet drives keep the ocean soundtrack untouched."
              },
              {
                title: "Caustic Halo",
                copy: "Dynamic caustics paint the cabin with living light."
              },
              {
                title: "Marine Chorus",
                copy: "Live sonar cues illuminate resident schools on approach."
              }
            ].map((item) => (
              <div key={item.title} className="panel-sheen rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm uppercase tracking-[0.3em] text-white/50">{item.title}</p>
                <p className="mt-3 text-sm text-white/70">{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
        <motion.div
          className="relative h-[420px] overflow-hidden rounded-3xl glass-panel sm:h-[520px]"
          style={{ y: diveOffset }}
        >
          <UnderwaterScene />
          <div className="absolute inset-0 dof-blur" />
          <ParallaxLayer offset={40} className="absolute inset-0">
            <div className="absolute bottom-6 left-6 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/70">
              Depth 120m
            </div>
          </ParallaxLayer>
        </motion.div>
      </section>

      <section className="mt-24 grid gap-8 lg:grid-cols-3">
        {[
          {
            title: "Oceanic Concierge",
            copy: "24/7 marine pilots, wellness stewards, and private chefs.",
            tag: "Service"
          },
          {
            title: "Adaptive Residence",
            copy: "Cabins shift lighting and acoustics as depths evolve.",
            tag: "Experience"
          },
          {
            title: "Pressurized Serenity",
            copy: "Multi-layer hulls keep the interior calm to 1000 meters.",
            tag: "Engineering"
          }
        ].map((card) => (
          <motion.div
            key={card.title}
            className="glass-panel rounded-3xl p-6"
            initial={revealInitial}
            whileInView={revealInView}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">{card.tag}</p>
            <h3 className="mt-4 text-xl text-white">{card.title}</h3>
            <p className="mt-3 text-sm text-white/70">{card.copy}</p>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
