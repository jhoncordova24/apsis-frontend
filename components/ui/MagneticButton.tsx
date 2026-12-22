"use client";
import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function MagneticButton({ children, href, onClick }: { children: React.ReactNode; href: string; onClick?: () => void }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current!.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.35);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };
  const leave = () => { x.set(0); y.set(0); };
  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick && ((e) => { e.preventDefault(); onClick(); })}
      onPointerMove={move}
      onPointerLeave={leave}
      style={{ x, y }}
      className="mono relative inline-flex items-center gap-3 rounded-full bg-emerald px-8 py-4 text-sm font-medium uppercase tracking-widest text-void shadow-[0_0_60px_-10px_#00b37e] transition-colors hover:bg-emerald-glow"
    >
      {children}
    </motion.a>
  );
}
