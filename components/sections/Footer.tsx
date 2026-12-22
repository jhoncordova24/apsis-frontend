"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";
import VariableProximity from "@/components/ui/VariableProximity";
import { openQuote } from "@/components/ui/QuoteModal";
import { copy } from "@/lib/content/copy";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  // Parallax: cada capa recorre una distancia distinta y todas encajan al llegar al final.
  const reduce = useReducedMotion();
  const textY = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -90, 0]);
  const horizonY = useTransform(scrollYProgress, [0, 1], [reduce ? "0%" : "25%", "0%"]);
  const wordY = useTransform(scrollYProgress, [0, 1], [reduce ? "0%" : "90%", "0%"]);
  const glow = useTransform(scrollYProgress, [0, 0.8], [0.3, 1]);

  return (
    <footer id="contacto" ref={ref} className="relative overflow-hidden pt-24 md:pt-32">
      <motion.div style={{ y: textY }} className="will-change-transform relative z-10 mx-auto max-w-4xl px-6 text-center">
        <h2 className="display text-3xl font-semibold leading-tight sm:text-4xl md:text-6xl">{copy.cta.title}</h2>
        <p className="mx-auto mt-6 max-w-xl text-white/60">{copy.cta.text}</p>
        <div className="mt-12">
          <MagneticButton href={`mailto:${copy.cta.email}`} onClick={openQuote}>
            {copy.cta.button}
          </MagneticButton>
        </div>
        <p className="mono mt-6 break-all text-xs text-white/40">{copy.cta.email}</p>
      </motion.div>

      <div className="relative mt-16 h-[38vw] min-h-[200px] md:mt-24 md:min-h-[220px]">
        {/* horizonte luminoso */}
        <motion.div
          style={{ opacity: glow, y: horizonY }}
          className="pointer-events-none will-change-transform absolute inset-x-[-20%] bottom-0 h-full"
        >
          {/* En móvil el resplandor es un degradado: un blur de 100px es de lo más caro para su GPU */}
          <div className="absolute inset-x-0 bottom-[-60%] hidden h-[120%] rounded-[50%] bg-emerald-glow/30 blur-[100px] md:block" />
          <div className="absolute inset-x-0 bottom-[-80%] h-[200%] bg-[radial-gradient(closest-side,rgba(16,185,129,.3),transparent)] md:hidden" />
          <div className="absolute inset-x-[10%] bottom-[-50%] h-[100%] rounded-[50%] border-t border-emerald-glow/80 bg-void shadow-[0_-10px_60px_#10b981aa]" />
        </motion.div>
        <motion.div
          style={{ y: wordY }}
          className="display will-change-transform pointer-events-none absolute inset-x-0 bottom-[-0.12em] z-10 select-none text-center text-[26vw] font-bold leading-none tracking-[-0.06em] text-white/90 [mask-image:linear-gradient(#000_30%,transparent_95%)]"
          aria-hidden
        >
          <VariableProximity text="APSIS" />
        </motion.div>
      </div>

      <div id="footer-bar" className="relative z-20 border-t border-line bg-void">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-6 text-center sm:flex-row">
          <span className="mono text-[11px] text-white/40">© 2026 APSIS — Desarrollo de Software</span>
          <span className="mono text-[11px] text-white/40">Apsis (n.): el punto más alto de una órbita.</span>
        </div>
      </div>
    </footer>
  );
}
