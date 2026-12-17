"use client";
import { motion } from "framer-motion";

// easeInOut suave: arranque y frenado progresivos, sin "golpe" inicial
const SMOOTH = [0.65, 0, 0.35, 1] as const;

export default function WordReveal({ text, delay = 0, className }: { text: string; delay?: number; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom" aria-hidden>
          <motion.span
            className="inline-block"
            initial={{ y: "100%", rotate: 2 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ duration: 1.4, ease: SMOOTH, delay: delay + i * 0.12 }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  );
}
