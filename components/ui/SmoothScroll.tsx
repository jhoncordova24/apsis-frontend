"use client";
import { useEffect } from "react";
import type Lenis from "lenis";

/* Lenis solo suaviza la rueda del ratón. En táctiles ni se descarga: el scroll nativo
   ya va por el compositor y así no queda un requestAnimationFrame corriendo siempre. */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    let lenis: Lenis | undefined;
    let id = 0;
    let disposed = false;
    if (!window.matchMedia("(pointer: coarse)").matches) {
      import("lenis").then(({ default: LenisClass }) => {
        if (disposed) return;
        const instance = new LenisClass({ lerp: 0.085, smoothWheel: true });
        lenis = instance;
        id = requestAnimationFrame(function raf(t) {
          instance.raf(t);
          id = requestAnimationFrame(raf);
        });
      });
    }
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute("href")!;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: 0 });
      else {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      }
    };
    document.addEventListener("click", onAnchor);
    const onLock = (e: Event) => ((e as CustomEvent<boolean>).detail ? lenis?.stop() : lenis?.start());
    window.addEventListener("scroll-lock", onLock);
    return () => {
      disposed = true;
      cancelAnimationFrame(id);
      document.removeEventListener("click", onAnchor);
      window.removeEventListener("scroll-lock", onLock);
      lenis?.destroy();
    };
  }, []);
  return <>{children}</>;
}
