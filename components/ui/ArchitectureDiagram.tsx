/**
 * Diagrama arquitectónico minimalista: Client UI → API / Edge → Database.
 * Líneas finas, tipografía mono y un pulso esmeralda que recorre las
 * conexiones cuando el padre (.group, p. ej. SpotlightCard) recibe hover.
 * Las animaciones viven en globals.css (.arch-*).
 */
const NODES = [
  { x: 24, label: "Client UI", meta: "React · RSC", tag: "01" },
  { x: 230, label: "API / Edge", meta: "Route Handlers", tag: "02" },
  { x: 436, label: "Database", meta: "PostgreSQL", tag: "03" },
];

const W = 140;
const H = 64;
const Y = 78;
const MID = Y + H / 2;

export default function ArchitectureDiagram({ className }: { className?: string }) {
  const links = [
    { d: `M${NODES[0].x + W} ${MID} H${NODES[1].x}`, cls: "arch-pulse-a", label: "HTTPS", lx: (NODES[0].x + W + NODES[1].x) / 2 },
    { d: `M${NODES[1].x + W} ${MID} H${NODES[2].x}`, cls: "arch-pulse-b", label: "SQL", lx: (NODES[1].x + W + NODES[2].x) / 2 },
  ];

  return (
    <svg
      viewBox="0 0 600 220"
      role="img"
      aria-label="Diagrama de arquitectura: interfaz de cliente, API en el edge y base de datos"
      className={className}
      fill="none"
    >
      <defs>
        <pattern id="arch-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.8" fill="rgba(255,255,255,0.07)" />
        </pattern>
        <linearGradient id="arch-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="arch-mask">
          <rect width="600" height="220" fill="url(#arch-fade)" />
        </mask>
      </defs>

      {/* rejilla de puntos, difuminada hacia abajo */}
      <rect width="600" height="220" fill="url(#arch-grid)" mask="url(#arch-mask)" />

      {/* cabecera técnica */}
      <text x="24" y="34" className="mono" fontSize="10" letterSpacing="2" fill="rgba(255,255,255,0.35)">
        REQUEST FLOW
      </text>
      <text x="576" y="34" textAnchor="end" className="mono arch-status" fontSize="10" letterSpacing="1" fill="rgba(255,255,255,0.35)">
        ● 200 OK
      </text>
      <line x1="24" y1="48" x2="576" y2="48" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

      {/* conexiones */}
      {links.map((l) => (
        <g key={l.label}>
          <path d={l.d} stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="3 4" />
          {/* pulso luminoso */}
          <path d={l.d} pathLength={100} className={`arch-pulse ${l.cls}`} stroke="#00B37E" strokeWidth="1.5" strokeLinecap="round" />
          <text x={l.lx} y={MID - 10} textAnchor="middle" className="mono" fontSize="9" letterSpacing="1" fill="rgba(255,255,255,0.35)">
            {l.label}
          </text>
        </g>
      ))}

      {/* nodos */}
      {NODES.map((n, i) => (
        <g key={n.label} className={`arch-node arch-node-${i}`}>
          <rect x={n.x} y={Y} width={W} height={H} rx="10" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" className="arch-node-box" />
          <text x={n.x + 14} y={Y + 20} className="mono" fontSize="9" fill="rgba(255,255,255,0.3)">
            {n.tag}
          </text>
          <text x={n.x + 14} y={Y + 40} className="mono" fontSize="13" fontWeight="500" fill="rgba(255,255,255,0.88)">
            {n.label}
          </text>
          <text x={n.x + 14} y={Y + 55} className="mono" fontSize="9.5" fill="rgba(255,255,255,0.4)">
            {n.meta}
          </text>
          <circle cx={n.x + W - 14} cy={Y + 16} r="2.5" className="arch-dot" fill="#00B37E" />
        </g>
      ))}

      {/* latencia, visible solo en hover */}
      <g className="mono arch-latency" fontSize="9" fill="#00B37E">
        <text x="300" y={Y + H + 28} textAnchor="middle" letterSpacing="1">
          p95 · 42ms
        </text>
      </g>
    </svg>
  );
}
