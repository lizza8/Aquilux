"use client";

import { useEffect, useRef } from "react";

type FallbackGlowProps = {
  className?: string;
};

export default function FallbackGlow({ className }: FallbackGlowProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.floor(width * window.devicePixelRatio);
      canvas.height = Math.floor(height * window.devicePixelRatio);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resize();
    const gradient = ctx.createRadialGradient(120, 120, 20, 120, 120, 240);
    gradient.addColorStop(0, "rgba(0,229,255,0.35)");
    gradient.addColorStop(1, "rgba(0,229,255,0)");
    const glow = ctx.createRadialGradient(260, 180, 20, 260, 180, 220);
    glow.addColorStop(0, "rgba(255,59,122,0.3)");
    glow.addColorStop(1, "rgba(255,59,122,0)");

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#02040f";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <div className={className}>
      <canvas ref={canvasRef} style={{ width: "100%", height: "100%" }} />
      <div className="fallback-glow">
        <span>Ambient glow mode.</span>
      </div>
    </div>
  );
}
