import Counter from "@/components/ui/Counter";
import Marquee from "@/components/ui/Marquee";
import { copy } from "@/lib/content/copy";

export default function StackMetrics() {
  const half = Math.ceil(copy.stack.length / 2);
  return (
    <section id="stack" className="overflow-x-hidden py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <p className="mono mb-4 text-xs tracking-[0.2em] text-emerald">STACK & RENDIMIENTO</p>
        <h2 className="display mb-10 max-w-3xl text-3xl sm:mb-16 sm:text-4xl font-semibold leading-tight md:text-6xl">
          Herramientas probadas. Números que puedes verificar.
        </h2>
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
      <div className="mt-24 space-y-6">
        <Marquee items={copy.stack.slice(0, half)} />
        <Marquee items={copy.stack.slice(half)} reverse />
      </div>
    </section>
  );
}
