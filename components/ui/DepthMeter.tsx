"use client";

import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useState } from "react";

type DepthMeterProps = {
  minDepth?: number;
  maxDepth?: number;
};

export function DepthMeter({ minDepth = 10, maxDepth = 1000 }: DepthMeterProps) {
  const { scrollYProgress } = useScroll();
  const depth = useTransform(scrollYProgress, [0, 1], [minDepth, maxDepth]);
  const glow = useTransform(scrollYProgress, [0, 1], [0.2, 0.8]);
  const [depthValue, setDepthValue] = useState(minDepth);

  useMotionValueEvent(depth, "change", (latest) => {
    setDepthValue(latest);
  });

  return (
    <div className="glass-panel rounded-3xl px-6 py-5 text-white/80">
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/50">
        <span>Depth Meter</span>
        <motion.span style={{ opacity: glow }} className="text-electric-cyan">
          Live
        </motion.span>
      </div>
      <div className="mt-4 flex items-end justify-between">
        <motion.div className="text-3xl font-semibold text-white" style={{ opacity: glow }}>
          {depthValue.toFixed(0)}m
        </motion.div>
        <div className="text-xs uppercase tracking-[0.3em] text-white/50">Pressure</div>
      </div>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full bg-electric-cyan"
          style={{ scaleX: scrollYProgress, originX: 0 }}
        />
      </div>
    </div>
  );
}
