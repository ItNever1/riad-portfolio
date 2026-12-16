"use client";

import { useEffect, useRef } from "react";

/**
 * Soft light that follows the cursor inside the hero.
 * Rendered on canvas — cheap, no re-renders. Hidden on touch devices.
 */
export default function Spotlight() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0,
      h = 0;
    const dpr = Math.min(window.devicePixelRatio, 2);
    const resize = () => {
      const r = canvas.parentElement!.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    let tx = w / 2,
      ty = h * 0.35;
    let x = tx,
      y = ty;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    const draw = () => {
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
      ctx.clearRect(0, 0, w, h);
      const g = ctx.createRadialGradient(x, y, 0, x, y, 340);
      g.addColorStop(0, "rgba(61,123,255,0.14)");
      g.addColorStop(0.4, "rgba(103,232,249,0.06)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 hidden md:block"
    />
  );
}
