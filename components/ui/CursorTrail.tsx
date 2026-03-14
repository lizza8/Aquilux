"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function CursorTrail() {
  const trailRef = useRef<HTMLDivElement | null>(null);
  const rippleRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const trail = trailRef.current;
    const ripple = rippleRef.current;
    if (!trail) return;

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    if (isCoarse) {
      const onTap = (event: PointerEvent) => {
        if (!ripple) return;
        ripple.style.left = `${event.clientX}px`;
        ripple.style.top = `${event.clientY}px`;
        ripple.classList.remove("tap-ripple");
        void ripple.offsetWidth;
        ripple.classList.add("tap-ripple");
      };

      window.addEventListener("pointerdown", onTap);
      return () => window.removeEventListener("pointerdown", onTap);
    }

    let raf = 0;
    const onMove = (event: PointerEvent) => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        trail.style.transform = `translate3d(${event.clientX - 12}px, ${
          event.clientY - 12
        }px, 0)`;
        trail.style.opacity = "1";
      });
    };

    const onLeave = () => {
      trail.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return (
    <>
      <div
        ref={trailRef}
        className="pointer-events-none fixed left-0 top-0 z-50 h-6 w-6 rounded-full border border-electric-cyan/50 bg-electric-cyan/10 opacity-0 shadow-[0_0_24px_rgba(0,229,255,0.35)] transition-opacity"
      />
      <div
        ref={rippleRef}
        className="pointer-events-none fixed left-0 top-0 z-50 h-14 w-14 rounded-full border border-electric-cyan/40 opacity-0"
      />
    </>
  );
}
