"use client";

import { motion } from "framer-motion";

export function GlassOrbSpinner() {
  return (
    <div className="flex items-center justify-center">
      <motion.div
        className="h-16 w-16 rounded-full border border-electric-cyan/50 bg-white/5 backdrop-blur-xl"
        animate={{ rotate: 360 }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}
