"use client";

import { useEffect, useRef } from "react";

type BubbleFieldProps = {
  density?: number;
  staticMode?: boolean;
  reducedMotion?: boolean;
};

type Bubble = {
  x: number;
  y: number;
  radius: number;
  speed: number;
  alpha: number;
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export function BubbleField({ density = 1, staticMode, reducedMotion }: BubbleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    let bubbles: Bubble[] = [];
    let lastTime = performance.now();
    let frameCount = 0;
    let lastFpsSample = performance.now();
    let fpsFactor = 1;

    const createBubble = (): Bubble => ({
      x: Math.random() * width,
      y: height + Math.random() * height,
      radius: 1 + Math.random() * 3.5,
      speed: 0.2 + Math.random() * 0.6,
      alpha: 0.2 + Math.random() * 0.45
    });

    const resize = () => {
      const { width: nextWidth, height: nextHeight } = canvas.getBoundingClientRect();
      width = nextWidth;
      height = nextHeight;
      const ratio = window.devicePixelRatio || 1;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(ratio, ratio);

      const baseCount = clamp(Math.round((width * height) / 22000) * density, 12, 120);
      const targetCount = clamp(Math.round(baseCount * fpsFactor), 8, 120);
      bubbles = Array.from({ length: targetCount }, createBubble);
    };

    const draw = (time: number) => {
      frameCount += 1;
      if (time - lastFpsSample > 1800) {
        const fps = (frameCount * 1000) / (time - lastFpsSample);
        fpsFactor = clamp(fps / 60, 0.6, 1);
        frameCount = 0;
        lastFpsSample = time;
      }

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(0, 229, 255, 0.45)";
      for (const bubble of bubbles) {
        ctx.beginPath();
        ctx.globalAlpha = bubble.alpha;
        ctx.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        if (!staticMode && !reducedMotion) {
          const delta = (time - lastTime) * 0.06;
          bubble.y -= bubble.speed * delta;
          bubble.x += Math.sin((time / 1000 + bubble.y) * 0.6) * 0.05;
          if (bubble.y < -10) {
            bubble.y = height + Math.random() * 40;
            bubble.x = Math.random() * width;
          }
        }
      }

      lastTime = time;
      if (!staticMode && !reducedMotion) {
        raf = requestAnimationFrame(draw);
      }
    };

    resize();
    draw(performance.now());

    if (!staticMode && !reducedMotion) {
      raf = requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize, { passive: true });
    return () => {
      window.removeEventListener("resize", resize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [density, reducedMotion, staticMode]);

  return <canvas ref={canvasRef} className="bubble-canvas" aria-hidden="true" />;
}
