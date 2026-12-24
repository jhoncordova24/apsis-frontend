"use client";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import SpotlightCard from "@/components/ui/SpotlightCard";
import LaptopScreenMock from "@/components/ui/LaptopScreenMock";
import PhoneScreenMock from "@/components/ui/PhoneScreenMock";
import TerminalMock from "@/components/ui/TerminalMock";
import AgentFlowMock from "@/components/ui/AgentFlowMock";
import SectionHeading from "@/components/ui/SectionHeading";
import { copy } from "@/lib/content/copy";
import { fadeUp } from "@/lib/animations/variants";

const visuals = [LaptopScreenMock, PhoneScreenMock, TerminalMock, AgentFlowMock];

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((t) => (
        <span key={t} className="mono rounded-full border border-line px-3 py-1 text-[11px] text-white/60">{t}</span>
      ))}
    </div>
  );
}

export default function Services() {
  const track = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [active, setActive] = useState(0);
  const Visual = visuals[active];
  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const child = el.children[0] as HTMLElement | undefined;
    if (!child) return;
    setIdx(Math.round(el.scrollLeft / (child.offsetWidth + 16)));
  };
  return (
    <section id="servicios" className="mx-auto max-w-7xl px-6 py-20 md:pb-10 md:pt-20">
      <SectionHeading eyebrow="SERVICIOS" title="Ingeniería de punta a punta. Un solo equipo." className="md:mb-8 md:max-w-none" />

      {/* móvil: carrusel */}
      <div
        ref={track}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden overscroll-x-contain pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:hidden"
      >
        {copy.services.map((s, i) => {
          const Mock = visuals[i];
          return (
            <motion.div
              key={s.title}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="w-full min-w-0 shrink-0 snap-center"
            >
              <SpotlightCard className="h-full">
                {/* el teléfono es vertical: se reduce entero (zoom) para que no dicte la altura del carrusel */}
                <div className={`mb-4 flex flex-1 items-center justify-center [&>*]:my-0 ${i === 1 ? "[zoom:0.65]" : ""}`}>
                  <Mock />
                </div>
                <div>
                  <h3 className="display mb-2 text-xl font-medium">{s.title}</h3>
                  <p className="mb-4 text-sm text-white/60">{s.text}</p>
                  <Tags tags={s.tags} />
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

      {/* desktop: lista a la izquierda, visual del servicio elegido a la derecha */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="hidden gap-4 md:grid md:grid-cols-[5fr_7fr]"
      >
        <div className="flex flex-col gap-2">
          {copy.services.map((s, i) => {
            const on = i === active;
            return (
              <div
                key={s.title}
                className={`flex flex-col justify-center rounded-2xl border transition-colors ${on ? "border-emerald/50 bg-white/[0.03]" : "flex-1 border-line hover:border-white/25"}`}
              >
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => setActive(i)}
                  className={`display w-full px-6 py-4 text-left text-xl font-medium transition-colors ${on ? "text-white" : "h-full text-white/50 hover:text-white"}`}
                >
                  {s.title}
                </button>
                {on && (
                  <div className="px-6 pb-5">
                    <p className="mb-4 text-sm text-white/60">{s.text}</p>
                    <Tags tags={s.tags} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <SpotlightCard className="h-[440px]">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="flex flex-1 items-center justify-center"
          >
            <div className="w-full max-w-lg">
              <Visual />
            </div>
          </motion.div>
        </SpotlightCard>
      </motion.div>
    </section>
  );
}
