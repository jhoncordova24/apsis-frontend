/**
 * Workflow estilo n8n (SVG + CSS): trigger → AI Agent (con modelo/memoria/tool)
 * → IF → dos acciones. Animaciones: .flow-line y .term-line en globals.css.
 */
import { useId } from "react";

type NodeProps = { x: number; y: number; w?: number; h?: number; label: string; accent?: boolean; delay: number; children: React.ReactNode };

function Node({ x, y, w = 44, h = 44, label, accent, delay, children }: NodeProps) {
  return (
    <g className="term-line" style={{ animationDelay: `${delay}s` }}>
      <rect
        x={x} y={y} width={w} height={h} rx={10}
        fill="#101116"
        stroke={accent ? "#10b981" : "rgba(255,255,255,.2)"}
        strokeWidth={accent ? 1.5 : 1}
      />
      {children}
      <text x={x + w / 2} y={y + h + 14} textAnchor="middle" className="mono" fontSize={9} fill="rgba(255,255,255,.5)">
        {label}
      </text>
    </g>
  );
}

function Sub({ x, label, delay }: { x: number; label: string; delay: number }) {
  return (
    <g className="term-line" style={{ animationDelay: `${delay}s` }}>
      <circle cx={x} cy={178} r={13} fill="#101116" stroke="rgba(255,255,255,.2)" />
      <circle cx={x} cy={178} r={3} fill="rgba(255,255,255,.5)" />
      <text x={x} y={206} textAnchor="middle" className="mono" fontSize={8} fill="rgba(255,255,255,.4)">
        {label}
      </text>
    </g>
  );
}

const wire = "rgba(255,255,255,.28)";

export default function AgentFlowMock({ className }: { className?: string }) {
  // id único: el mock se monta dos veces (carrusel móvil y panel desktop)
  const dots = useId();
  return (
    <div aria-hidden className={`mx-auto my-4 w-full max-w-lg ${className ?? ""}`}>
      <div className="flex items-center rounded-xl md:aspect-[490/239] border border-white/15 bg-[#101116] p-3 shadow-[0_20px_60px_-15px_rgba(0,179,126,.25)] transition-transform duration-500 group-hover:-translate-y-1">
        <svg viewBox="0 0 490 215" className="w-full" fill="none">
          {/* fondo punteado tipo canvas */}
          <defs>
            <pattern id={dots} width="14" height="14" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="0.8" fill="rgba(255,255,255,.1)" />
            </pattern>
          </defs>
          <rect width="490" height="215" fill={`url(#${dots})`} />

          {/* conexiones principales */}
          <path d="M64 92 H140" stroke={wire} strokeWidth={1.5} />
          <path d="M224 92 H290" stroke={wire} strokeWidth={1.5} />
          <path d="M334 92 C380 92 380 42 420 42" stroke={wire} strokeWidth={1.5} />
          <path d="M334 92 C380 92 380 142 420 142" stroke={wire} strokeWidth={1.5} />
          {/* pulso de datos */}
          <g stroke="#10b981" strokeWidth={1.5} strokeLinecap="round">
            <path className="flow-line" d="M64 92 H140" />
            <path className="flow-line" d="M224 92 H290" style={{ animationDelay: ".5s" }} />
            <path className="flow-line" d="M334 92 C380 92 380 42 420 42" style={{ animationDelay: "1s" }} />
            <path className="flow-line" d="M334 92 C380 92 380 142 420 142" style={{ animationDelay: "1s" }} />
          </g>

          {/* conexiones de sub-nodos al agente */}
          <g stroke={wire} strokeWidth={1} strokeDasharray="2 3">
            <path d="M155 122 L148 165" />
            <path d="M182 122 V165" />
            <path d="M209 122 L216 165" />
          </g>

          {/* nodos */}
          <Node x={20} y={70} label="Webhook" delay={0}>
            <path d="M46 82 L38 94 H44 L42 104 L50 91 H44 Z" fill="#10b981" />
          </Node>

          <Node x={140} y={62} w={84} h={60} label="AI Agent" accent delay={0.6}>
            <path d="M182 78 L186 90 L198 94 L186 98 L182 110 L178 98 L166 94 L178 90 Z" fill="#10b981" />
          </Node>

          <Node x={290} y={70} label="IF" delay={1.2}>
            <path d="M304 82 H312 L322 92 M312 102 H304 M312 102 L322 92 M322 92 H326" stroke="rgba(255,255,255,.75)" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
          </Node>

          <Node x={420} y={20} label="Slack" delay={1.8}>
            <path d="M437 33 L435 51 M447 33 L445 51 M429 39 H451 M429 45 H451" stroke="rgba(255,255,255,.75)" strokeWidth={1.5} strokeLinecap="round" />
          </Node>

          <Node x={420} y={120} label="Google Sheets" delay={1.8}>
            <rect x={430} y={130} width={24} height={24} rx={3} stroke="rgba(255,255,255,.75)" strokeWidth={1.5} />
            <path d="M430 138 H454 M430 146 H454 M440 130 V154" stroke="rgba(255,255,255,.75)" strokeWidth={1.2} />
          </Node>

          <Sub x={148} label="Modelo" delay={0.9} />
          <Sub x={182} label="Memoria" delay={1.0} />
          <Sub x={216} label="Tool" delay={1.1} />
        </svg>
      </div>
    </div>
  );
}
