"use client";

import { useEffect, useRef } from "react";

/** Floating ember particles on a 2D canvas. Paused when off-screen or reduced motion. */
export default function Embers({ count = 40, className = "" }: { count?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    type P = { x: number; y: number; vx: number; vy: number; r: number; life: number; max: number; hue: number };
    const ps: P[] = [];
    const spawn = (initial = false): P => {
      const w = cv.clientWidth, h = cv.clientHeight;
      const max = 4 + Math.random() * 6;
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : h + 10,
        vx: (Math.random() - 0.5) * 12,
        vy: -(18 + Math.random() * 40),
        r: 0.6 + Math.random() * 1.8,
        life: initial ? Math.random() * max : 0,
        max,
        hue: 18 + Math.random() * 22,
      };
    };
    for (let i = 0; i < count; i++) ps.push(spawn(true));
    let raf = 0, last = performance.now(), visible = false;
    const resize = () => {
      cv.width = cv.clientWidth * dpr;
      cv.height = cv.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, cv.clientWidth, cv.clientHeight);
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];
        p.life += dt;
        if (p.life > p.max || p.y < -10) { ps[i] = spawn(); continue; }
        p.vx += Math.sin(now / 700 + i) * 6 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const k = p.life / p.max;
        const a = Math.sin(Math.PI * k) * 0.9;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, `hsla(${p.hue + 20},100%,75%,${a})`);
        g.addColorStop(0.4, `hsla(${p.hue},100%,55%,${a * 0.5})`);
        g.addColorStop(1, `hsla(${p.hue},100%,50%,0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      if (visible) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) { last = performance.now(); raf = requestAnimationFrame(tick); }
    });
    io.observe(cv);
    window.addEventListener("resize", resize);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [count]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
