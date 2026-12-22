"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const NUMBER = "51957995839";
export const OPEN_QUOTE_EVENT = "open-quote";
export const openQuote = () => window.dispatchEvent(new Event(OPEN_QUOTE_EVENT));

const TYPES = ["Aplicación web", "Aplicación móvil", "Agentes de IA / automatización", "Otro"];

const field =
  "w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-emerald/60";
const label = "mono mb-1.5 block text-[10px] uppercase tracking-widest text-white/50";

export default function QuoteModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_QUOTE_EVENT, show);
    return () => window.removeEventListener(OPEN_QUOTE_EVENT, show);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    // El overflow va en <html>, que es quien hace scroll; además hay que detener Lenis
    const root = document.documentElement;
    const { overflow, scrollbarGutter } = root.style;
    root.style.overflow = "hidden";
    root.style.scrollbarGutter = "stable";
    window.dispatchEvent(new CustomEvent("scroll-lock", { detail: true }));
    return () => {
      document.removeEventListener("keydown", onKey);
      root.style.overflow = overflow;
      root.style.scrollbarGutter = scrollbarGutter;
      window.dispatchEvent(new CustomEvent("scroll-lock", { detail: false }));
    };
  }, [open]);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const g = (k: string) => String(d.get(k) ?? "").trim();
    const text =
      `Hola, quiero cotizar un proyecto.\n\n` +
      `Nombre: ${g("name")}\n` +
      `Email: ${g("email")}\n` +
      (g("phone") ? `Teléfono: ${g("phone")}\n` : "") +
      `Tipo de proyecto: ${g("type")}\n\n` +
      `Detalle: ${g("details")}`;
    window.open(`https://wa.me/${NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    setOpen(false);
  };

  const ease = [0.22, 1, 0.36, 1] as const;
  const item = {
    hidden: { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
  };

  return (
    <AnimatePresence>
      {open && (
    <motion.div
      key="quote"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto overscroll-contain bg-void/90 p-4 md:bg-void/80 md:backdrop-blur-md"
      onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
      role="dialog"
      data-lenis-prevent
      aria-modal="true"
      aria-label="Cotizar proyecto"
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.97 }}
        transition={{ duration: 0.45, ease }}
        className="relative my-auto w-full max-w-lg rounded-3xl border border-line bg-space p-6 md:p-8"
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Cerrar"
          className="absolute right-4 top-4 rounded-full p-2 text-white/50 transition hover:bg-white/5 hover:text-white"
        >
          <X size={18} />
        </button>
        <h2 className="display text-2xl font-semibold md:text-3xl">Cotiza tu proyecto</h2>
        <p className="mt-2 text-sm text-white/60">Cuéntanos qué quieres construir y te respondemos en menos de 24 horas.</p>

        <motion.form
          onSubmit={onSubmit}
          className="mt-6 space-y-4"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } } }}
        >
          <motion.div variants={item}>
            <label className={label} htmlFor="q-name">Nombre</label>
            <input id="q-name" name="name" required autoComplete="name" className={field} placeholder="Tu nombre" />
          </motion.div>
          <motion.div variants={item} className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={label} htmlFor="q-email">Email</label>
              <input id="q-email" name="email" type="email" required autoComplete="email" className={field} placeholder="tu@correo.com" />
            </div>
            <div>
              <label className={label} htmlFor="q-phone">Teléfono (opcional)</label>
              <input id="q-phone" name="phone" type="tel" autoComplete="tel" className={field} placeholder="999 999 999" />
            </div>
          </motion.div>
          <motion.div variants={item}>
            <label className={label} htmlFor="q-type">Tipo de proyecto</label>
            <select id="q-type" name="type" required defaultValue="" className={field}>
              <option value="" disabled>Selecciona una opción</option>
              {TYPES.map((t) => (
                <option key={t} value={t} className="bg-space">{t}</option>
              ))}
            </select>
          </motion.div>
          <motion.div variants={item}>
            <label className={label} htmlFor="q-details">Cuéntanos del proyecto</label>
            <textarea id="q-details" name="details" required rows={4} className={`${field} resize-none`} placeholder="Objetivo, plazos, presupuesto aproximado…" />
          </motion.div>
          <motion.button
            variants={item}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="mono inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald px-6 py-3.5 text-xs font-medium uppercase tracking-widest text-void transition hover:bg-emerald-glow"
          >
            Enviar cotización
          </motion.button>
        </motion.form>
      </motion.div>
    </motion.div>
      )}
    </AnimatePresence>
  );
}
