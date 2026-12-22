"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import ParticleRays from "@/components/ui/ParticleRays";
import { openQuote } from "@/components/ui/QuoteModal";
import { copy } from "@/lib/content/copy";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [particles, setParticles] = useState(16500);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  // Menos partículas en pantallas pequeñas para cuidar batería y fluidez.
  useEffect(() => {
    if (window.matchMedia("(max-width: 767px)").matches) setParticles(7000);
  }, []);

  return (
    <section id="top" ref={ref} className="relative flex min-h-svh flex-col justify-center overflow-hidden pb-32 pt-28 md:pb-40">
      {/* haces de luz con partículas */}
      <motion.div style={{ opacity: fade }} className="absolute inset-0">
        <ParticleRays color="#10b981" particleColor="#6ee7b7" particleCount={particles} />
      </motion.div>
      {/* viñeta para legibilidad */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,rgba(8,8,10,.75),transparent)]" />

      {/* sombra superior para que el nav se lea sobre los haces */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-void/90 via-void/55 to-transparent" />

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

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-void" />
    </section>
  );
}
