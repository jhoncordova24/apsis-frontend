export default function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const row = (k: string) => (
    <ul key={k} className="flex shrink-0 items-center gap-12 pr-12" aria-hidden={k === "b"}>
      {items.map((t) => (
        <li key={t} className="display flex items-center gap-12 text-3xl font-medium text-white/35 md:text-5xl">
          {t}
          <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div className="flex animate-[marquee_40s_linear_infinite]" style={{ animationDirection: reverse ? "reverse" : "normal" }}>
        {row("a")}
        {row("b")}
      </div>
      <style>{`@keyframes marquee{to{transform:translateX(-50%)}}`}</style>
    </div>
  );
}
