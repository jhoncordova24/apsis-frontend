"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, useSpring } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import FireStar from "@/components/ui/FireStar";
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
  const p = useSpring(useTransform(scrollYProgress, [0.03, 0.9], [0, 1], { clamp: true }), { stiffness: 120, damping: 26 });
  const cx = useTransform(p, (v) => pt(Math.min(Math.max(v, 0), 1)).x);
  const cy = useTransform(p, (v) => pt(Math.min(Math.max(v, 0), 1)).y);
  const [active, setActive] = useState(0);
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const f = () => setMobile(mq.matches);
    f(); mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);
  useMotionValueEvent(p, "change", (v) => setActive(Math.min(3, Math.round(v * 3))));

  // Sin actividad y con la sección fijada, avanza a la siguiente fase. Mueve el scroll real
  // (no un estado aparte), así al volver a hacer scroll no hay saltos.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    let locked = false; // modal abierto
    const advance = () => {
      const el = ref.current;
      if (!el || locked || document.hidden) return;
      const { top, height } = el.getBoundingClientRect();
      const range = height - window.innerHeight;
      if (top > 1 || -top > range) return; // la sección no está fijada
      const v = (-top / range - 0.03) / 0.87; // mismo mapeo que `p`
      const next = Math.floor(Math.max(v, 0) * 3 + 0.05) + 1;
      if (next > 3) return;
      window.scrollTo({ top: window.scrollY + top + (0.03 + (next / 3) * 0.87) * range, behavior: "smooth" });
    };
    const restart = () => {
      clearTimeout(timer);
      timer = window.setTimeout(advance, 4000);
    };
    const onLock = (e: Event) => { locked = (e as CustomEvent<boolean>).detail; restart(); };
    const events = ["scroll", "wheel", "touchstart", "touchend", "pointerdown", "keydown"] as const;
    events.forEach((n) => window.addEventListener(n, restart, { passive: true }));
    document.addEventListener("visibilitychange", restart);
    window.addEventListener("scroll-lock", onLock);
    restart();
    return () => {
      clearTimeout(timer);
      events.forEach((n) => window.removeEventListener(n, restart));
      document.removeEventListener("visibilitychange", restart);
      window.removeEventListener("scroll-lock", onLock);
    };
  }, []);

  return (
    <section id="orbita" ref={ref} className="relative h-[270vh] md:h-[480vh]">
      <div className="sticky top-0 flex h-svh items-start overflow-hidden pb-8 pt-24 md:pb-0 md:pt-0">
        <div className="mx-auto my-auto grid w-full max-w-7xl items-center gap-8 px-6 md:gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionHeading compact eyebrow="LA ÓRBITA DE TRABAJO" title="De la idea al lanzamiento." />
            <ol className="space-y-4 md:space-y-5">
              {copy.phases.map((ph, i) => (
                <li key={ph.title} className={cn("flex gap-4 transition-all md:gap-5 duration-500", i === active ? "opacity-100" : "opacity-30")}>
                  <span className={cn("mono mt-1 text-sm", i === active ? "text-emerald" : "text-white/60")}>0{i + 1}</span>
                  <div>
                    <h3 className="display text-lg font-medium leading-snug md:text-2xl">{ph.title}</h3>
                    <div className={cn("grid transition-all duration-500", i === active ? "grid-rows-[1fr] pt-2" : "grid-rows-[0fr]")}>
                      <p className="overflow-hidden text-[13px] leading-relaxed text-white/60 md:text-base">{ph.text}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <svg viewBox={mobile ? "60 50 880 500" : "0 0 1000 600"} className="mt-2 max-h-[34svh] w-full overflow-visible md:max-h-none" fill="none" aria-hidden>
            <defs>
              {/* Degradado en vez de feGaussianBlur: el filtro se recalculaba en cada fotograma del scroll */}
              <radialGradient id="glow">
                <stop offset="0" stopColor="#10b981" stopOpacity=".6" />
                <stop offset=".3" stopColor="#10b981" stopOpacity=".52" />
                <stop offset=".55" stopColor="#10b981" stopOpacity=".28" />
                <stop offset=".8" stopColor="#10b981" stopOpacity=".06" />
                <stop offset="1" stopColor="#10b981" stopOpacity="0" />
              </radialGradient>
            </defs>
            <g transform={`rotate(${TILT} ${CX} ${CY})`}>
              <ellipse cx={CX} cy={CY} rx={RX} ry={RY} stroke="#fff" strokeOpacity=".1" strokeDasharray="2 8" />
              <path d={arc} stroke="#fff" strokeOpacity=".08" strokeWidth="1.5" />
              <motion.path d={arc} stroke="#10b981" strokeWidth="2" strokeLinecap="round" style={{ pathLength: p }} />
              {/* cuerpo central */}
              <FireStar cx={CX} cy={CY} />
              {/* nodos de fase */}
              {[0, 1, 2, 3].map((i) => {
                const n = pt(i / 3);
                return (
                  <g key={i}>
                    <circle cx={n.x} cy={n.y} r={i === active ? (mobile ? 10 : 7) : (mobile ? 6 : 4)} fill={i <= active ? "#00b37e" : "#0d0e12"} stroke={i <= active ? "#00b37e" : "#ffffff55"} style={{ transition: "all .4s" }} />
                    <text x={n.x} y={n.y + (i === 1 ? 30 : -18)} textAnchor="middle" fontSize={mobile ? 18 : 12} fill={i === active ? "#10b981" : "#ffffff55"} fontFamily="var(--font-space-grotesk)" letterSpacing="2" transform={`rotate(${-TILT} ${n.x} ${n.y})`}>
                      {copy.phases[i].tag}
                    </text>
                  </g>
                );
              })}
              {/* punto luminoso */}
              <motion.circle cx={cx} cy={cy} r="40" fill="url(#glow)" />
              <motion.circle cx={cx} cy={cy} r="7" fill="#fff" />
              <motion.circle cx={cx} cy={cy} r="4" fill="#00b37e" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
