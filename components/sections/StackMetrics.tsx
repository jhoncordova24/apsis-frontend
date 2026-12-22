import Counter from "@/components/ui/Counter";
import TechLoop from "@/components/ui/TechLoop";
import SectionHeading from "@/components/ui/SectionHeading";
import { copy } from "@/lib/content/copy";

export default function StackMetrics() {
  return (
    <section id="stack" className="overflow-x-hidden py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="STACK & RENDIMIENTO" title="Herramientas probadas. Números que puedes verificar." />
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-line lg:grid-cols-4">
          {copy.metrics.map((m) => (
            <div key={m.label} className="min-w-0 bg-space p-5 sm:p-8 md:p-10">
              <dd className="display whitespace-nowrap text-3xl font-semibold text-white sm:text-5xl md:text-6xl">
                <Counter value={m.value} decimals={m.decimals} suffix={m.suffix} />
              </dd>
              <dt className="mono mt-3 break-words text-[10px] uppercase tracking-wider text-white/50 sm:text-[11px] sm:tracking-widest">{m.label}</dt>
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-16 sm:mt-24">
        <TechLoop />
      </div>
    </section>
  );
}
