/**
 * Teléfono único, completo y con contenido animado (UI dibujada en CSS,
 * sin capturas). Las animaciones viven en globals.css (.phone-*).
 */
export default function PhoneScreenMock({ className }: { className?: string }) {
  const bars = [40, 65, 50, 80, 60, 95, 75, 55];
  return (
    <div aria-hidden className={`relative mx-auto my-4 w-40 ${className ?? ""}`}>
      <div className="relative aspect-[9/19] w-full rounded-[2rem] border border-white/20 bg-[#101116] p-[5px] shadow-[0_20px_60px_-15px_rgba(0,179,126,.3)] transition-transform duration-500 group-hover:-translate-y-1">
        <div className="relative flex h-full flex-col overflow-hidden rounded-[1.65rem] bg-void px-3 pb-2 pt-9">
          {/* isla */}
          <div className="absolute left-1/2 top-2 h-3 w-12 -translate-x-1/2 rounded-full bg-black" />

          <div className="flex items-center justify-between">
            <p className="mono text-[8px] tracking-[0.2em] text-white/35">APSIS / APP</p>
            <span className="phone-dot h-1.5 w-1.5 rounded-full bg-emerald" />
          </div>
          <p className="display mt-1 text-[16px] font-medium leading-tight text-white/90">Hoy</p>

          {/* tarjeta con gráfico animado */}
          <div className="mt-2 rounded-xl border border-white/10 bg-white/[0.03] p-2">
            <div className="flex items-center justify-between">
              <span className="mono text-[8px] text-white/40">SYNC</span>
              <span className="mono phone-value text-[8px] text-emerald">+12.4%</span>
            </div>
            <div className="mt-1.5 flex h-11 items-end gap-[3px]">
              {bars.map((h, k) => (
                <span
                  key={k}
                  className={`phone-bar flex-1 rounded-sm ${k === 5 ? "bg-emerald" : "bg-white/15"}`}
                  style={{ height: `${h}%`, animationDelay: `${k * 0.12}s` }}
                />
              ))}
            </div>
          </div>

          {/* lista que entra en cascada */}
          <div className="mt-2 flex-1 space-y-2 overflow-hidden">
            {[0, 1, 2, 3].map((r) => (
              <div key={r} className="phone-row flex items-center gap-2" style={{ animationDelay: `${r * 0.35}s` }}>
                <span className={`h-6 w-6 shrink-0 rounded-md border ${r === 0 ? "border-emerald/50 bg-emerald/15" : "border-white/10 bg-white/[0.04]"}`} />
                <div className="flex-1 space-y-1">
                  <span className="block h-1.5 w-3/4 rounded bg-white/25" />
                  <span className="block h-1.5 w-1/2 rounded bg-white/10" />
                </div>
                <span className="phone-check mono text-[8px] text-emerald" style={{ animationDelay: `${r * 0.35 + 0.6}s` }}>✓</span>
              </div>
            ))}
          </div>

          {/* barra de tabs */}
          <div className="mt-1 flex items-center justify-around border-t border-white/10 pt-1.5">
            {[0, 1, 2].map((t) => (
              <span key={t} className={`h-1.5 w-1.5 rounded-full ${t === 0 ? "bg-emerald" : "bg-white/20"}`} />
            ))}
          </div>
          <div className="mx-auto mt-1.5 h-[3px] w-14 rounded-full bg-white/30" />
        </div>
      </div>
    </div>
  );
}
