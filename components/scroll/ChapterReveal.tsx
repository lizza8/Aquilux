"use client";

import { motion } from "framer-motion";

type ChapterRevealProps = {
  title: string;
  description: string;
  index: number;
};

export function ChapterReveal({ title, description, index }: ChapterRevealProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20%" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="glass-panel rounded-3xl p-6"
    >
      <h3 className="font-[var(--font-orbitron)] text-xl text-white">{title}</h3>
      <p className="mt-3 text-sm text-white/70">{description}</p>
    </motion.article>
  );
}
