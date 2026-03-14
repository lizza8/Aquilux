"use client";

import { motion } from "framer-motion";

type FloatingOrbProps = {
  x: number;
  y: number;
  pulse: number;
};

export default function FloatingOrb({ x, y, pulse }: FloatingOrbProps) {
  return (
    <motion.div
      className="orb"
      animate={{
        x,
        y,
        scale: 1 + pulse * 0.6,
        opacity: 0.6 + pulse * 0.4,
      }}
      transition={{
        type: "spring",
        stiffness: 120,
        damping: 18,
        mass: 0.6,
      }}
    />
  );
}
