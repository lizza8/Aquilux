"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { GlassButton } from "@/components/ui/GlassButton";

const navItems = [
  { label: "Landing", href: "/" },
  { label: "Fleet", href: "/fleet" },
  { label: "Depths", href: "/depths" },
  { label: "Residences", href: "/residences" }
];

export function GlassNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mt-4 flex items-center justify-between rounded-full glass-panel px-4 py-3">
          <Link href="/" className="text-lg font-semibold tracking-[0.32em] text-white">
            <span className="font-[var(--font-cormorant)]">AQUILUX</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm text-white/70">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="hidden md:flex">
            <GlassButton href="/fleet" size="sm">
              Explore Fleet
            </GlassButton>
          </div>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="md:hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/80"
            aria-label="Toggle navigation menu"
          >
            Menu
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-xl"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              className="mx-auto mt-24 max-w-lg rounded-3xl glass-panel p-8"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm uppercase tracking-[0.3em] text-white/60">
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-white/70"
                >
                  Close
                </button>
              </div>
              <div className="mt-8 grid gap-4 text-lg">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-white/80 transition hover:text-white"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="mt-10">
                <GlassButton href="/fleet" fullWidth>
                  Begin Configuration
                </GlassButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
