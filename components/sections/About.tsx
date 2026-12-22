"use client";
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { copy } from "@/lib/content/copy";
import SectionHeading from "@/components/ui/SectionHeading";
import VariableProximity from "@/components/ui/VariableProximity";

function Value({ title, text }: { title: string; text: string }) {
  return (
    <li className="border-b border-void/25 py-8 last:border-b-0 md:border-b-0 md:border-l md:px-8 md:pb-0 md:first:border-l-0 md:first:pl-0 md:last:pr-0">
      <h3 aria-label={title} className="display text-3xl font-semibold">
        <span aria-hidden>
          <VariableProximity text={title} min={480} />
        </span>
      </h3>
      <p className="mt-3 leading-relaxed text-void/80">{text}</p>
    </li>
  );
}

export default function About() {
  const { eyebrow, title, text, values } = copy.about;
  // El verde nace como un círculo en el borde superior y crece con el scroll hasta cubrir la sección
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  // Se escala un círculo de fondo (solo transform): recortar la sección con clip-path la repintaba entera en cada scroll
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 0.9], [0, 0.08, 0.4, 1]);
  // El título se anima cuando el verde ya casi cubrió la sección, para que se vea
  const [play, setPlay] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v > 0.75) setPlay(true);
  });
  return (
    <section ref={ref} id="nosotros">
      <div
        className="relative isolate overflow-hidden rounded-[2rem] text-void selection:bg-void selection:text-emerald md:rounded-[3rem]"
      >
        {/* El diámetro llega justo a las esquinas inferiores: radio = distancia desde el centro del borde superior */}
        <div aria-hidden className="pointer-events-none absolute inset-0 [container-type:size]">
          {/* En móvil el círculo se dibuja a 1/4 y se amplía x4: misma animación con una textura 16 veces menor */}
          <div className="absolute left-1/2 top-0 h-0 w-0 origin-top-left [--q:4] scale-[4] md:scale-none md:[--q:1]">
            <motion.div
              style={{ x: "-50%", y: "-50%", scale: reduce ? 1 : scale }}
              className="absolute left-0 top-0 aspect-square w-[calc((2*hypot(50cqw,100cqh)+4px)/var(--q))] rounded-full bg-emerald will-change-transform"
            />
          </div>
        </div>
        <div className="relative mx-auto max-w-7xl px-6 py-14 md:pt-20 md:pb-16">
          <div className="grid gap-x-16 lg:grid-cols-[7fr_5fr] lg:items-start">
            <SectionHeading play={play} eyebrow={eyebrow} title={title} className="[&>p]:font-semibold [&>p]:text-void lg:mb-0! lg:[&>h2]:text-6xl" />
            <div className="space-y-4 text-base leading-relaxed text-void/80 sm:text-lg lg:pt-9">
              {text.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <ul className="mt-12 hidden border-t-2 border-void md:grid md:grid-cols-3">
            {values.map((v) => (
              <Value key={v.title} title={v.title} text={v.text} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
