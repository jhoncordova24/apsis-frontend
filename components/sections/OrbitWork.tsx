"use client";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, useSpring } from "framer-motion";
import { copy } from "@/lib/content/copy";
import { cn } from "@/lib/utils";

const CX = 500, CY = 300, RX = 400, RY = 170, TILT = -14;
const A0 = Math.PI;            // periapsis (izquierda)
const SPAN = Math.PI * 1.5;    // 270° de trayectoria
const pt = (p: number) => {
  const a = A0 + p * SPAN;
  return { x: CX + RX * Math.cos(a), y: CY + RY * Math.sin(a) };
};
const arc = (() => {
  const s = pt(0), e = pt(1);
  return `M ${s.x} ${s.y} A ${RX} ${RY} 0 1 1 ${e.x} ${e.y}`;
})();

export default function OrbitWork() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(useTransform(scrollYProgress, [0.05, 0.95], [0, 1], { clamp: true }), { stiffness: 90, damping: 24 });
  const cx = useTransform(p, (v) => pt(Math.min(Math.max(v, 0), 1)).x);
  const cy = useTransform(p, (v) => pt(Math.min(Math.max(v, 0), 1)).y);
  const [active, setActive] = useState(0);
  useMotionValueEvent(p, "change", (v) => setActive(Math.min(3, Math.round(v * 3))));

  return (
    <section id="orbita" ref={ref} className="relative h-[480vh]">
      <div className="sticky top-0 flex h-svh items-start overflow-hidden pb-6 pt-20 md:items-center md:pb-0 md:pt-0">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-4 px-6 md:gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="mono mb-2 text-[11px] tracking-[0.2em] text-emerald md:mb-4 md:text-xs">LA ÓRBITA DE TRABAJO</p>
            <h2 className="display mb-5 text-[1.75rem] font-semibold leading-tight md:mb-10 md:text-6xl">
              De la idea al lanzamiento, paso a paso.
            </h2>
            <ol className="space-y-3 md:space-y-5">
              {copy.phases.map((ph, i) => (
                <li key={ph.title} className={cn("flex gap-5 transition-all duration-500", i === active ? "opacity-100" : "opacity-30")}>
                  <span className={cn("mono mt-1 text-sm", i === active ? "text-emerald" : "text-white/60")}>0{i + 1}</span>
                  <div>
                    <h3 className="display text-xl font-medium md:text-2xl">{ph.title}</h3>
                    <div className={cn("grid transition-all duration-500", i === active ? "grid-rows-[1fr] pt-2" : "grid-rows-[0fr]")}>
                      <p className="overflow-hidden text-sm leading-relaxed text-white/60 md:text-base">{ph.text}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <svg viewBox="0 0 1000 600" className="max-h-[28svh] w-full md:max-h-none" fill="none" aria-hidden>
            <defs>
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="8" />
              </filter>
            </defs>
            <g transform={`rotate(${TILT} ${CX} ${CY})`}>
              <ellipse cx={CX} cy={CY} rx={RX} ry={RY} stroke="#fff" strokeOpacity=".1" strokeDasharray="2 8" />
              <path d={arc} stroke="#fff" strokeOpacity=".08" strokeWidth="1.5" />
              <motion.path d={arc} stroke="#10b981" strokeWidth="2" strokeLinecap="round" style={{ pathLength: p }} />
              {/* cuerpo central */}
              <circle cx={CX} cy={CY} r="9" fill="#fff" />
              <circle cx={CX} cy={CY} r="40" fill="#10b981" opacity=".08" />
              {/* nodos de fase */}
              {[0, 1, 2, 3].map((i) => {
                const n = pt(i / 3);
                return (
                  <g key={i}>
                    <circle cx={n.x} cy={n.y} r={i === active ? 7 : 4} fill={i <= active ? "#00b37e" : "#0d0e12"} stroke={i <= active ? "#00b37e" : "#ffffff55"} style={{ transition: "all .4s" }} />
                    <text x={n.x} y={n.y + (i === 1 ? 30 : -18)} textAnchor="middle" fontSize="13" fill={i === active ? "#10b981" : "#ffffff55"} fontFamily="var(--font-jetbrains)" letterSpacing="2" transform={`rotate(${-TILT} ${n.x} ${n.y})`}>
                      {copy.phases[i].tag}
                    </text>
                  </g>
                );
              })}
              {/* punto luminoso */}
              <motion.circle cx={cx} cy={cy} r="22" fill="#10b981" opacity=".6" filter="url(#glow)" />
              <motion.circle cx={cx} cy={cy} r="7" fill="#fff" />
              <motion.circle cx={cx} cy={cy} r="4" fill="#00b37e" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
