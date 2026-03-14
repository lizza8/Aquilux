"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function MobileCTABar() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 220);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 inset-x-0 z-40 md:hidden transition ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="m-4 rounded-full glass-panel px-4 py-3">
        <div className="flex items-center justify-between text-sm text-white">
          <span className="uppercase tracking-[0.2em] text-white/60">Immersion</span>
          <Link
            href="/fleet"
            className="rounded-full border border-electric-cyan/40 bg-electric-cyan/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white"
          >
            Configure
          </Link>
        </div>
      </div>
    </div>
  );
}
