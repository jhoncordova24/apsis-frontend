"use client";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import SpotlightCard from "@/components/ui/SpotlightCard";
import LaptopScreenMock from "@/components/ui/LaptopScreenMock";
import PhoneScreenMock from "@/components/ui/PhoneScreenMock";
import TerminalMock from "@/components/ui/TerminalMock";
import AgentFlowMock from "@/components/ui/AgentFlowMock";
import { copy } from "@/lib/content/copy";
import { fadeUp } from "@/lib/animations/variants";

export default function Services() {
  const track = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const child = el.children[0] as HTMLElement | undefined;
    if (!child) return;
    setIdx(Math.round(el.scrollLeft / (child.offsetWidth + 16)));
  };
  return (
    <section id="servicios" className="mx-auto max-w-7xl px-6 py-20 md:py-32">
      <p className="mono mb-4 text-xs tracking-[0.2em] text-emerald">SERVICIOS</p>
      <h2 className="display mb-10 max-w-3xl md:mb-16 text-3xl font-semibold leading-tight sm:text-4xl md:text-6xl">
        Ingeniería de punta a punta. Un solo equipo.
      </h2>
      <div
        ref={track}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden overscroll-x-contain pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:snap-none md:grid-cols-6 md:overflow-visible md:p-0"
      >
        {copy.services.map((s, i) => {
          return (
            <motion.div
              key={s.title}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className={`w-full min-w-0 shrink-0 snap-center md:w-auto md:shrink ${s.span}`}
            >
              <SpotlightCard className="h-full min-h-[260px]">
                {i === 0 && (
                  <div className="my-6 flex flex-1 items-center justify-center">
                    <LaptopScreenMock />
                  </div>
                )}
                {i === 1 && <PhoneScreenMock />}
                {i === 2 && <TerminalMock />}
                {i === 3 && <AgentFlowMock />}
                <div className={i === 0 ? "" : i === 1 ? "mt-2" : "mt-auto pt-6"}>
                  <h3 className="display mb-3 text-2xl font-medium md:text-3xl">{s.title}</h3>
                  <p className="mb-6 max-w-xl text-white/60">{s.text}</p>
                  <div className="flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span key={t} className="mono rounded-full border border-line px-3 py-1 text-[11px] text-white/60">{t}</span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
      <div className="mt-2 flex items-center justify-center gap-2 md:hidden" aria-hidden>
        {copy.services.map((s, i) => (
          <span key={s.title} className={`h-1.5 rounded-full transition-all ${i === idx ? "w-6 bg-emerald" : "w-1.5 bg-white/25"}`} />
        ))}
      </div>
    </section>
  );
}
