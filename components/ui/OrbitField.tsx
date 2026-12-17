"use client";
import { useEffect, useRef } from "react";
import type { MotionValue } from "framer-motion";

type P = { a: number; e: number; w: number; th: number; sp: number; green: boolean; size: number; alpha: number };

/**
 * Campo de trayectorias keplerianas: miles de cuerpos en elipses con un foco común.
 * Van lentos en el apoapsis y rápidos en el periapsis (2ª ley de Kepler), así que
 * la densidad de luz se concentra en un punto sin necesidad de dibujar un planeta.
 */
export default function OrbitField({ progress }: { progress: MotionValue<number> }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, lastW = 0, dpr = 1, raf = 0, visible = true;
    let parts: P[] = [];
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let scroll = 0;
    const unsub = progress.on("change", (v) => (scroll = v));

    const build = () => {
      const n = w < 700 ? 420 : 1100;
      const base = Math.max(w, h);
      parts = Array.from({ length: n }, () => {
        const a = base * (0.12 + Math.pow(Math.random(), 1.6) * 0.75);
        return {
          a,
          e: 0.35 + Math.random() * 0.5,
          w: -0.38 + (Math.random() - 0.5) * 0.7, // haz casi paralelo
          th: Math.random() * Math.PI * 2,
          sp: 0.55 + Math.random() * 0.9,
          green: Math.random() < 0.22,
          size: Math.random() < 0.06 ? 1.8 : 1,
          alpha: 0.25 + Math.random() * 0.6,
        };
      });
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nw = canvas.clientWidth, nh = canvas.clientHeight;
      // En móvil la barra del navegador cambia la altura al deslizar: no reconstruir las partículas por eso.
      const widthChanged = Math.abs(nw - lastW) > 1;
      if (!widthChanged && parts.length && Math.abs(nh - h) < 160) return;
      w = nw; h = nh; lastW = nw;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (widthChanged || !parts.length) build();
    };

    const pos = (p: P, th: number, ox: number, oy: number, rot: number) => {
      const r = (p.a * (1 - p.e * p.e)) / (1 + p.e * Math.cos(th));
      const ang = th + p.w + rot;
      return [ox + r * Math.cos(ang), oy + r * Math.sin(ang) * 0.55] as const;
    };

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      const ox = w * 0.5 + mouse.x * 40, oy = h * (w < 700 ? 0.44 : 0.58) + mouse.y * 26;
      const rot = scroll * 1.3;
      const boost = 1 + scroll * 5;
      for (const p of parts) {
        const k = 1 + p.e * Math.cos(p.th);
        p.th += 0.0016 * p.sp * k * k * boost; // Kepler: dθ ∝ (1+e·cosθ)²
        const [x, y] = pos(p, p.th, ox, oy, rot);
        const [x0, y0] = pos(p, p.th - 0.035 * k, ox, oy, rot);
        const dx = x - ox, dy = y - oy;
        const near = Math.max(0, 1 - Math.hypot(dx, dy) / (Math.min(w, h) * 0.45));
        ctx.strokeStyle = p.green
          ? `rgba(16,185,129,${Math.min(1, p.alpha * (0.6 + near))})`
          : `rgba(255,255,255,${Math.min(1, p.alpha * (0.25 + near * 0.9))})`;
        ctx.lineWidth = p.size;
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.tx = e.clientX / window.innerWidth - 0.5;
      mouse.ty = e.clientY / window.innerHeight - 0.5;
    };
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting));
    io.observe(canvas);
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    if (reduce) { visible = true; frame(); cancelAnimationFrame(raf); } else frame();
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); unsub();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [progress]);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden />;
}
