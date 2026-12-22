"use client";
import { useEffect, useRef } from "react";

const MIN = 300;
const MAX = 700; // rango de peso de Space Grotesk

/* Adaptado de ReactBits (VariableProximity): cada letra gana peso según la cercanía del cursor.
   En pantallas táctiles o con movimiento reducido el texto queda fijo en negrita. */
export default function VariableProximity({ text, min = MIN }: { text: string; min?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    const letters = Array.from(root.querySelectorAll<HTMLElement>("[data-letter]"));
    const weights = letters.map(() => MAX);
    let mx = -9999, my = -9999, frame = 0, visible = false;

    const tick = () => {
      const radius = window.innerWidth * 0.22;
      // Primero se mide todo y después se escribe, para no forzar reflows.
      const targets = letters.map((el) => {
        const r = el.getBoundingClientRect();
        const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
        const t = Math.max(0, 1 - d / radius);
        return min + (MAX - min) * t;
      });
      let moving = false;
      letters.forEach((el, i) => {
        weights[i] += (targets[i] - weights[i]) * 0.12;
        if (Math.abs(targets[i] - weights[i]) > 0.5) moving = true;
        el.style.fontVariationSettings = `"wght" ${weights[i].toFixed(1)}`;
      });
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { if (visible && !frame) frame = requestAnimationFrame(tick); };

    const onMove = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; wake(); };
    const onLeave = () => { mx = my = -9999; wake(); };
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); });
    io.observe(root);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", wake, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", wake);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [min]);

  return (
    <span ref={ref}>
      {text.split("").map((ch, i) => (
        // La copia invisible en negrita fija el ancho: las letras no se desplazan al cambiar de peso.
        <span key={i} className="relative inline-block">
          <span className="invisible">{ch}</span>
          <span data-letter className="absolute inset-0">{ch}</span>
        </span>
      ))}
    </span>
  );
}
