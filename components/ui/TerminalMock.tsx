/** Terminal de deploy animada (CSS puro). Animaciones: .term-* en globals.css */
const lines: { t: string; c?: string }[] = [
  { t: "$ terraform apply", c: "text-white/80" },
  { t: "plan: 12 to add, 0 to destroy", c: "text-white/40" },
  { t: "✓ queue · sqs", c: "text-emerald" },
  { t: "✓ database · rds", c: "text-emerald" },
  { t: "✓ ci/cd · github actions", c: "text-emerald" },
  { t: "✓ monitoring · alarms on", c: "text-emerald" },
  { t: "✓ deployed · 0 downtime", c: "text-emerald" },
];

export default function TerminalMock({ className }: { className?: string }) {
  return (
    <div aria-hidden className={`mx-auto my-4 w-full max-w-lg ${className ?? ""}`}>
      <div className="flex flex-col overflow-hidden md:aspect-[490/239] rounded-xl border border-white/15 bg-[#101116] shadow-[0_20px_60px_-15px_rgba(0,179,126,.25)] transition-transform duration-500 group-hover:-translate-y-1">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="mono ml-2 text-[10px] text-white/40">deploy.sh</span>
          <span className="mono ml-auto text-[10px] text-emerald">
            <span className="phone-dot mr-1 inline-block h-1.5 w-1.5 rounded-full bg-emerald" />
            99.9%
          </span>
        </div>
        <div className="flex flex-1 flex-col justify-center space-y-1.5 px-4 py-3">
          {lines.map((l, i) => (
            <p key={i} className={`mono term-line text-[11px] ${l.c}`} style={{ animationDelay: `${i * 0.6}s` }}>
              {l.t}
            </p>
          ))}
          <span className="phone-dot block h-3 w-1.5 bg-emerald" />
        </div>
      </div>
    </div>
  );
}
