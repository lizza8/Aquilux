"use client";

import { useEffect, useState } from "react";

type Burst = {
  id: number;
  x: number;
  y: number;
  seeds: number[];
};

export function BubbleBurst() {
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);

  useEffect(() => {
    setPrefersReducedMotion(
      typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const onPointer = (event: PointerEvent) => {
      const nextBurst: Burst = {
        id: Date.now(),
        x: event.clientX,
        y: event.clientY,
        seeds: Array.from({ length: 10 }, () => Math.random())
      };
      setBursts((prev) => [...prev.slice(-8), nextBurst]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((burst) => burst.id !== nextBurst.id));
      }, 900);
    };

    window.addEventListener("pointerdown", onPointer);
    return () => window.removeEventListener("pointerdown", onPointer);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div className="bubble-burst" aria-hidden="true">
      {bursts.map((burst) => (
        <div key={burst.id}>
          {burst.seeds.map((seed, index) => (
            <span
              key={`${burst.id}-${index}`}
              style={{
                left: burst.x + (seed - 0.5) * 60,
                top: burst.y + (seed - 0.5) * 20,
                width: 6 + seed * 8,
                height: 6 + seed * 8,
                animationDelay: `${seed * 0.2}s`
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
