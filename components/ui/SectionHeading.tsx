"use client";
import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

const eyebrowIn: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

/* BlurText (React Bits), adaptado a framer-motion */
const blurWord: Variants = {
  hidden: { opacity: 0, y: -20, filter: "blur(10px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: EASE } },
};

type Props = {
  eyebrow: string;
  title: string;
  className?: string;
  /** Versión reducida en móvil, para secciones con alto limitado */
  compact?: boolean;
  /** Si se indica, controla la animación en vez de dispararla al entrar en pantalla */
  play?: boolean;
};

export default function SectionHeading({ eyebrow, title, className, compact, play }: Props) {
  return (
    <motion.div
      className={cn("max-w-3xl", compact ? "mb-7 md:mb-16" : "mb-10 md:mb-16", className)}
      initial="hidden"
      animate={play ? "show" : undefined}
      whileInView={play === undefined ? "show" : undefined}
      viewport={{ once: true, amount: 0.6 }}
      variants={{ show: { transition: { staggerChildren: 0.08 } } }}
    >
      <motion.p variants={eyebrowIn} className={cn("mono tracking-[0.2em] text-emerald", compact ? "mb-3 text-[11px] md:mb-4 md:text-xs" : "mb-4 text-xs")}>
        {eyebrow}
      </motion.p>
      <h2
        aria-label={title}
        className={cn("display font-semibold leading-tight md:text-5xl", compact ? "text-[1.6rem] sm:text-4xl" : "text-3xl sm:text-4xl")}
      >
        {title.split(" ").map((word, i) => (
          <span key={i} aria-hidden>
            {/* En táctiles se anula el blur (obliga a repintar en cada fotograma): quedan solo opacidad y desplazamiento */}
            <motion.span variants={blurWord} className="inline-block pointer-coarse:filter-none!">
              {word}
            </motion.span>{" "}
          </span>
        ))}
      </h2>
    </motion.div>
  );
}
