/**
 * Laptop con editor de código + navegador, dibujada en CSS (sin capturas).
 * Las animaciones viven en globals.css (.laptop-*, reusa .phone-*).
 */
const code: { w: string; c: string; indent?: boolean }[] = [
  { w: "55%", c: "bg-emerald/70" },
  { w: "70%", c: "bg-white/30", indent: true },
  { w: "45%", c: "bg-white/20", indent: true },
  { w: "62%", c: "bg-emerald/40", indent: true },
  { w: "30%", c: "bg-white/20" },
  { w: "58%", c: "bg-emerald/70" },
  { w: "75%", c: "bg-white/30", indent: true },
  { w: "40%", c: "bg-white/20", indent: true },
];

export default function LaptopScreenMock({ className }: { className?: string }) {
  return (
    <div aria-hidden className={`relative mx-auto my-4 w-full max-w-xl ${className ?? ""}`}>
      <div className="transition-transform duration-500 group-hover:-translate-y-1">
        {/* pantalla */}
        <div className="rounded-t-xl border border-white/20 bg-[#101116] p-[5px] pb-[6px] shadow-[0_20px_60px_-15px_rgba(0,179,126,.3)]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-void">
            <div className="absolute left-1/2 top-0 h-1.5 w-12 -translate-x-1/2 rounded-b bg-black" />
            <div className="grid h-full grid-cols-[1.1fr_1fr]">
              {/* editor */}
              <div className="flex flex-col border-r border-white/10 p-2 pt-3">
                <div className="mb-1.5 flex items-center gap-1">
                  <span className="h-1 w-1 rounded-full bg-white/25" />
                  <span className="h-1 w-1 rounded-full bg-white/25" />
                  <span className="h-1 w-1 rounded-full bg-white/25" />
                  <span className="mono ml-1 text-[7px] text-white/40">api/route.ts</span>
                </div>
                <div className="space-y-1.5">
                  {code.map((l, i) => (
                    <div key={i} className={`flex items-center gap-1.5 ${l.indent ? "pl-3" : ""}`}>
                      <span className="mono w-2 text-[6px] text-white/20">{i + 1}</span>
                      <span
                        className={`laptop-line h-1 rounded ${l.c}`}
                        style={{ width: l.w, animationDelay: `${i * 0.35}s` }}
                      />
                    </div>
                  ))}
                  <span className="phone-dot ml-5 block h-2 w-[2px] bg-emerald" />
                </div>
              </div>
              {/* navegador */}
              <div className="flex flex-col p-2 pt-3">
                <div className="mb-1.5 flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-1.5 py-[2px]">
                  <span className="phone-dot h-1 w-1 rounded-full bg-emerald" />
                  <span className="mono text-[6px] text-white/40">apsis.dev</span>
                </div>
                <div className="rounded-md border border-white/10 bg-white/[0.03] p-1.5">
                  <div className="flex items-center justify-between">
                    <span className="mono text-[6px] text-white/40">REQ/S</span>
                    <span className="mono phone-value text-[6px] text-emerald">200 OK</span>
                  </div>
                  <div className="mt-1 flex h-6 items-end gap-[2px]">
                    {[40, 65, 50, 85, 60, 95].map((h, k) => (
                      <span
                        key={k}
                        className={`phone-bar flex-1 rounded-sm ${k === 5 ? "bg-emerald" : "bg-white/15"}`}
                        style={{ height: `${h}%`, animationDelay: `${k * 0.12}s` }}
                      />
                    ))}
                  </div>
                </div>
                <div className="mt-1.5 space-y-1.5">
                  {[0, 1, 2].map((r) => (
                    <div key={r} className="phone-row flex items-center gap-1.5" style={{ animationDelay: `${r * 0.35}s` }}>
                      <span className={`h-3 w-3 shrink-0 rounded border ${r === 0 ? "border-emerald/50 bg-emerald/15" : "border-white/10 bg-white/[0.04]"}`} />
                      <span className="block h-1 w-3/4 rounded bg-white/20" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-transparent" />
          </div>
        </div>
        {/* base */}
        <div className="relative -mx-[4%] h-2 rounded-b-xl border-x border-b border-white/15 bg-gradient-to-b from-[#2a2c33] to-[#15161a]">
          <div className="absolute left-1/2 top-0 h-[3px] w-[16%] -translate-x-1/2 rounded-b bg-black/60" />
        </div>
      </div>
    </div>
  );
}
