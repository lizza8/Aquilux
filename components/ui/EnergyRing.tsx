"use client";

import { motion } from "framer-motion";

export function EnergyRing() {
  return (
    <motion.div
      className="relative h-24 w-24 rounded-full border border-electric-cyan/40"
      animate={{
        boxShadow: [
          "0 0 20px rgba(0,245,255,0.2)",
          "0 0 40px rgba(0,245,255,0.4)",
          "0 0 20px rgba(0,245,255,0.2)"
        ]
      }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="absolute inset-2 rounded-full border border-violet-energy/30" />
      <div className="absolute inset-5 rounded-full bg-electric-cyan/10" />
    </motion.div>
  );
}
