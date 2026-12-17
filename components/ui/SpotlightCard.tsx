"use client";
import { useRef } from "react";
import { cn } from "@/lib/utils";

export default function SpotlightCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className={cn("group relative overflow-hidden rounded-3xl bg-line p-px", className)}
      style={{ ["--x" as string]: "50%", ["--y" as string]: "50%" }}
    >
      {/* borde iluminado */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--x) var(--y), #10b981, transparent 60%)" }}
      />
      <div className="relative flex h-full flex-col rounded-[calc(1.5rem-1px)] bg-space p-8">
        {/* glow interior */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: "radial-gradient(360px circle at var(--x) var(--y), rgba(16,185,129,.12), transparent 70%)" }}
        />
        <div className="relative flex h-full flex-col">{children}</div>
      </div>
    </div>
  );
}
