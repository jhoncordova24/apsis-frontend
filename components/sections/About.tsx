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
  const radius = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 10, 50, 150]);
  const clipPath = useTransform(radius, (r) => `circle(${r}% at 50% 0%)`);
  // El título se anima cuando el verde ya casi cubrió la sección, para que se vea
  const [play, setPlay] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v > 0.75) setPlay(true);
  });
  return (
    <section ref={ref} id="nosotros">
      <motion.div
        style={{ clipPath: reduce ? undefined : clipPath }}
        className="overflow-hidden rounded-[2rem] bg-emerald text-void selection:bg-void selection:text-emerald md:rounded-[3rem]"
      >
        <div className="mx-auto max-w-7xl px-6 py-14 md:pt-20 md:pb-16">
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
      </motion.div>
    </section>
  );
}
