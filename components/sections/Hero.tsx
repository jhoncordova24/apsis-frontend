"use client";
import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import OrbitField from "@/components/ui/OrbitField";
import { openQuote } from "@/components/ui/QuoteModal";
import { copy } from "@/lib/content/copy";

const readouts = [
  ["PERIAPSIS", "Precisión"],
  ["APOAPSIS", "Alcance"],
  ["ECC", "0.82"],
  ["STATUS", "Nominal"],
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const spot = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  useEffect(() => {
    const f = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      spot.current?.style.setProperty("--mx", `${e.clientX}px`);
      spot.current?.style.setProperty("--my", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", f);
    return () => window.removeEventListener("pointermove", f);
  }, []);

  return (
    <section id="top" ref={ref} className="relative flex min-h-svh flex-col justify-center overflow-hidden pb-32 pt-28 md:pb-40">
      {/* rejilla técnica */}
      <div
        className="absolute inset-0 opacity-70 [mask-image:radial-gradient(70%_60%_at_50%_45%,#000,transparent)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.05) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      {/* campo de órbitas */}
      <motion.div style={{ opacity: fade }} className="absolute inset-0">
        <OrbitField progress={scrollYProgress} />
      </motion.div>
      {/* resplandor que sigue al cursor */}
      <div
        ref={spot}
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(500px circle at var(--mx,50%) var(--my,40%), rgba(16,185,129,.10), transparent 70%)" }}
      />
      {/* viñeta para legibilidad */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,rgba(8,8,10,.75),transparent)]" />

      <motion.div style={{ y: textY, opacity: fade }} className="relative z-10 mx-auto max-w-6xl px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
          className="display text-[clamp(2.5rem,min(8.5vw,14svh),8rem)] font-semibold leading-[1.02]"
        >
          {copy.heroLines[0]}
          <br />
          <span className="bg-gradient-to-b from-white to-emerald-glow bg-clip-text text-transparent">
            {copy.heroLines[1]}
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1], delay: 0.6 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/60 md:text-lg"
        >
          <span className="md:hidden">{copy.heroSubShort}</span>
          <span className="hidden md:inline">{copy.heroSub}</span>
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1], delay: 0.8 }}
          className="mt-8 flex flex-nowrap items-center justify-center gap-2 sm:gap-4"
        >
          <button type="button" onClick={openQuote} className="mono inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 py-2.5 text-[10px] font-medium uppercase tracking-wider sm:gap-2 sm:px-6 sm:py-3 sm:text-xs sm:tracking-widest text-void transition hover:bg-emerald-glow">
            Cotizar proyecto
          </button>
          <a href="#orbita" className="mono inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-white/[0.03] px-4 py-2.5 text-[10px] uppercase tracking-wider sm:gap-2 sm:px-6 sm:py-3 sm:text-xs sm:tracking-widest text-white/80 backdrop-blur transition hover:border-white/30">
            Cómo trabajamos
          </a>
        </motion.div>
      </motion.div>

      {/* lecturas técnicas */}
      <motion.dl
        style={{ opacity: fade }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute inset-x-0 bottom-6 z-10 mx-auto hidden w-full max-w-6xl grid-cols-4 gap-6 px-6 md:grid"
      >
        {readouts.map(([k, v]) => (
          <div key={k} className="border-t border-line pt-3">
            <dt className="mono text-[10px] tracking-[0.25em] text-white/40">{k}</dt>
            <dd className="mono mt-1 text-xs text-white/80">{v}</dd>
          </div>
        ))}
      </motion.dl>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-void" />
    </section>
  );
}
