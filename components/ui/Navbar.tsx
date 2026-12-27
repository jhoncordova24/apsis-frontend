"use client";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { openQuote } from "./QuoteModal";
import { copy } from "@/lib/content/copy";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const f = () => {
      setSolid(window.scrollY > 40);
      // En móvil los links están ocultos: no hace falta medir las secciones en cada scroll
      if (!desktop.matches) return;
      const line = window.innerHeight * 0.4;
      let current = "";
      for (const n of copy.nav) {
        const el = document.getElementById(n.href.slice(1));
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) current = n.href;
      }
      // al final de la página, el último link (contacto) queda activo
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = copy.nav[copy.nav.length - 1].href;
      }
      setActive(current);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        solid && "bg-void md:bg-void/85 md:backdrop-blur-xl"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a href="#top" className="display flex items-baseline gap-2 text-lg font-semibold tracking-tight">
          {/* 13px = altura de mayúscula de Space Grotesk a 18px */}
          <Logo size={13} /> APSIS
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {copy.nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setActive(n.href)} aria-current={active === n.href ? "true" : undefined}
              className={cn(
                "mono text-xs uppercase tracking-widest transition hover:text-white",
                active === n.href ? "text-emerald" : "text-white/60"
              )}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <button type="button" onClick={openQuote} className="mono rounded-full border border-line bg-white/5 px-4 py-2 text-xs uppercase tracking-widest transition hover:border-emerald/60 hover:text-emerald">
          Cotizar
        </button>
      </div>
    </header>
  );
}
