"use client";

import { useEffect, useState } from "react";

export function FullscreenToggle() {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggle = async () => {
    if (typeof document === "undefined") return;
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen().catch(() => null);
    } else {
      await document.exitFullscreen().catch(() => null);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="rounded-full border border-electric-cyan/30 bg-electric-cyan/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/80"
    >
      {isFullscreen ? "Exit Immersion" : "Full-Screen Dive"}
    </button>
  );
}
