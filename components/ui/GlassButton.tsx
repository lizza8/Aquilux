"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type GlassButtonProps = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
};

const sizeClasses = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base"
};

export function GlassButton({
  children,
  href,
  onClick,
  size = "md",
  fullWidth = false
}: GlassButtonProps) {
  const [burst, setBurst] = useState(false);
  const resetTimeout = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimeout.current) window.clearTimeout(resetTimeout.current);
    };
  }, []);

  const handlePointerDown = () => {
    setBurst(true);
    if (resetTimeout.current) window.clearTimeout(resetTimeout.current);
    resetTimeout.current = window.setTimeout(() => setBurst(false), 600);
  };

  const classes = `inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/90 backdrop-blur-xl transition hover:border-electric-cyan/40 hover:shadow-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan ${
    sizeClasses[size]
  } ${fullWidth ? "w-full" : ""}`;

  const content = (
    <motion.span
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="relative inline-flex items-center gap-2"
    >
      {burst && (
        <span className="pointer-events-none absolute left-1/2 top-1/2 h-10 w-10 rounded-full border border-electric-cyan/60 tap-ripple" />
      )}
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={`group ${classes}`}
        onClick={onClick}
        onPointerDown={handlePointerDown}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={`group ${classes}`}
      onClick={onClick}
      onPointerDown={handlePointerDown}
    >
      {content}
    </button>
  );
}
