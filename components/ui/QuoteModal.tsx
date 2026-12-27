"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";

const NUMBER = "51957995839";
export const OPEN_QUOTE_EVENT = "open-quote";
export const openQuote = () => window.dispatchEvent(new Event(OPEN_QUOTE_EVENT));

const TYPES = ["Aplicación web", "Aplicación móvil", "Agentes de IA / automatización", "Otro"];

const field =
  "w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition";
const label = "mono mb-1.5 block text-[10px] uppercase tracking-widest text-white/50";

const EMPTY = { name: "", email: "", phone: "", type: "", details: "" };
type Field = keyof typeof EMPTY;
const MIN_DETAILS = 10;

// Cada regla devuelve el mensaje de error, o "" si el valor es válido
const RULES: Record<Field, (v: string) => string> = {
  name: (v) => (!v ? "Ingresa tu nombre" : v.length < 2 || !/\p{L}/u.test(v) ? "Ingresa un nombre válido" : ""),
  email: (v) => (!v ? "Ingresa tu email" : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "Email no válido, ej. tu@correo.com" : ""),
  phone: (v) => {
    if (!v) return "";
    const digits = v.replace(/\D/g, "").length;
    return !/^\+?[\d\s()-]+$/.test(v) || digits < 7 || digits > 15 ? "Teléfono no válido" : "";
  },
  type: (v) => (!v ? "Selecciona una opción" : ""),
  details: (v) =>
    !v ? "Cuéntanos sobre tu proyecto" : v.length < MIN_DETAILS ? `Escribe al menos ${MIN_DETAILS} caracteres (${v.length}/${MIN_DETAILS})` : "",
};

export default function QuoteModal() {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});

  useEffect(() => {
    const show = () => {
      setValues(EMPTY);
      setTouched({});
      setOpen(true);
    };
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

  // El error aparece al salir del campo (o al enviar) y desde ahí se actualiza en cada tecla
  const check = (name: Field) => {
    const value = values[name].trim();
    const error = RULES[name](value);
    const invalid = !!touched[name] && !!error;
    const valid = !!value && !error;
    return { error, invalid, valid };
  };

  const bind = (name: Field) => {
    const { invalid, valid } = check(name);
    return {
      id: `q-${name}`,
      name,
      value: values[name],
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
        setValues((v) => ({ ...v, [name]: e.target.value })),
      onBlur: () => setTouched((t) => ({ ...t, [name]: true })),
      "aria-invalid": invalid,
      "aria-describedby": invalid ? `q-${name}-error` : undefined,
      className: `${field} ${invalid ? "border-red-400/70" : valid ? "border-emerald/50 focus:border-emerald" : "border-line focus:border-emerald/60"}`,
    };
  };

  const labelFor = (name: Field, text: string) => (
    <label className={`${label} flex items-center gap-1.5`} htmlFor={`q-${name}`}>
      {text}
      {check(name).valid && <Check size={12} className="text-emerald" aria-hidden />}
    </label>
  );

  const errorFor = (name: Field) => {
    const { error, invalid } = check(name);
    return (
      <p id={`q-${name}-error`} aria-live="polite" className="mt-1 min-h-4 text-xs text-red-400">
        {invalid ? error : ""}
      </p>
    );
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const names = Object.keys(EMPTY) as Field[];
    const firstInvalid = names.find((n) => RULES[n](values[n].trim()));
    if (firstInvalid) {
      setTouched(Object.fromEntries(names.map((n) => [n, true])));
      e.currentTarget.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    const g = (k: Field) => values[k].trim();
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
          noValidate
          className="mt-6 space-y-1.5"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } } }}
        >
          <motion.div variants={item}>
            {labelFor("name", "Nombre")}
            <input {...bind("name")} required autoComplete="name" placeholder="Tu nombre" />
            {errorFor("name")}
          </motion.div>
          <motion.div variants={item} className="grid gap-x-4 gap-y-1.5 sm:grid-cols-2">
            <div>
              {labelFor("email", "Email")}
              <input {...bind("email")} type="email" required autoComplete="email" placeholder="tu@correo.com" />
              {errorFor("email")}
            </div>
            <div>
              {labelFor("phone", "Teléfono (opcional)")}
              <input {...bind("phone")} type="tel" autoComplete="tel" placeholder="999 999 999" />
              {errorFor("phone")}
            </div>
          </motion.div>
          <motion.div variants={item}>
            {labelFor("type", "Tipo de proyecto")}
            <select {...bind("type")} required>
              <option value="" disabled>Selecciona una opción</option>
              {TYPES.map((t) => (
                <option key={t} value={t} className="bg-space">{t}</option>
              ))}
            </select>
            {errorFor("type")}
          </motion.div>
          <motion.div variants={item}>
            {labelFor("details", "Cuéntanos del proyecto")}
            <textarea {...bind("details")} required rows={4} style={{ resize: "none" }} placeholder="Objetivo, plazos, presupuesto aproximado…" />
            {errorFor("details")}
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
