"use client";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { copy } from "@/lib/content/copy";
import SpotlightCard from "@/components/ui/SpotlightCard";

const loop = { repeat: Infinity, ease: "easeInOut" as const };

/* Precisión: mira de precisión con anillos que pulsan y un punto que se ajusta */
function PrecisionViz() {
  return (
    <svg viewBox="0 0 80 80" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="1.2">
      {[30, 20, 10].map((r, i) => (
        <motion.circle
          key={r}
          cx="40"
          cy="40"
          r={r}
          style={{ transformOrigin: "40px 40px" }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.9, 0.35] }}
          transition={{ ...loop, duration: 2.4, delay: i * 0.25 }}
        />
      ))}
      <line x1="40" y1="2" x2="40" y2="18" />
      <line x1="40" y1="62" x2="40" y2="78" />
      <line x1="2" y1="40" x2="18" y2="40" />
      <line x1="62" y1="40" x2="78" y2="40" />
      <motion.circle
        r="2.6"
        fill="currentColor"
        stroke="none"
        animate={{ cx: [26, 48, 36, 40, 40], cy: [50, 30, 44, 38, 40] }}
        transition={{ duration: 3, repeat: Infinity, repeatDelay: 0.8, ease: "easeOut" }}
      />
    </svg>
  );
}

/* Transparencia: lista de tareas que se marcan una a una, estilo demo semanal */
function TransparencyViz() {
  const widths = ["70%", "50%", "82%"];
  return (
    <div className="flex h-full w-full flex-col justify-center gap-3">
      {widths.map((w, i) => (
        <div key={i} className="flex items-center gap-2">
          <motion.span
            className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-current"
            animate={{ backgroundColor: ["rgba(0,0,0,0)", "currentColor", "currentColor", "rgba(0,0,0,0)"] }}
            transition={{ duration: 4.5, repeat: Infinity, delay: i * 0.7, times: [0, 0.2, 0.85, 1] }}
          />
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-current"
              style={{ maxWidth: w }}
              animate={{ width: ["0%", "100%", "100%", "0%"] }}
              transition={{ duration: 4.5, repeat: Infinity, delay: i * 0.7, times: [0, 0.3, 0.85, 1], ease: "easeInOut" }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

/* Durabilidad: capas de arquitectura que se apilan y respiran */
function DurabilityViz() {
  return (
    <svg viewBox="0 0 80 80" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="1.2">
      {[0, 1, 2].map((i) => (
        <motion.path
          key={i}
          d="M40 10 L70 24 L40 38 L10 24 Z"
          fill="rgba(52,211,153,0.08)"
          initial={{ y: 0 }}
          animate={{ y: [-6, i * 14, i * 14, -6], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: (2 - i) * 0.35, times: [0, 0.3, 0.8, 1], ease: "easeOut" }}
        />
      ))}
    </svg>
  );
}

const visuals: Record<string, ReactNode> = {
  Precisión: <PrecisionViz />,
  Transparencia: <TransparencyViz />,
  Durabilidad: <DurabilityViz />,
};

export default function About() {
  const { eyebrow, title, text, values } = copy.about;
  return (
    <section id="nosotros" className="overflow-x-clip mx-auto max-w-7xl px-6 py-20 sm:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mono mb-4 text-xs tracking-[0.2em] text-emerald">{eyebrow}</p>
          <h2 className="display text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">{title}</h2>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-white/60 sm:text-lg">
            {text.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <ul className="space-y-4">
          {values.map((v, i) => (
            <motion.li
              key={v.title}
              initial={{ opacity: 0, filter: "blur(16px)", x: 40, scale: 0.96 }}
              whileInView={{ opacity: 1, filter: "blur(0px)", x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: i * 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard>
                <div className="flex items-center gap-5 sm:gap-6">
                  <div className="min-w-0 flex-1">
                    <h3 className="display text-xl font-semibold sm:text-2xl">{v.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{v.text}</p>
                  </div>
                  <div className="h-20 w-20 shrink-0 text-emerald sm:h-24 sm:w-24">{visuals[v.title]}</div>
                </div>
              </SpotlightCard>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
