// Estrella como las del cielo: núcleo pequeño, destellos finos y parpadeo suave.
// Solo degradados y transformaciones CSS (sin filtros), para no frenar el scroll.

// Destello de cuatro puntas muy afiladas.
const spikes = (cx: number, cy: number, r: number, w: number) =>
  `M ${cx} ${cy - r} Q ${cx} ${cy - w} ${cx + w} ${cy} Q ${cx + r * 0.2} ${cy} ${cx + r} ${cy}` +
  ` Q ${cx + r * 0.2} ${cy} ${cx + w} ${cy} Q ${cx} ${cy + w} ${cx} ${cy + r}` +
  ` Q ${cx} ${cy + w} ${cx - w} ${cy} Q ${cx - r * 0.2} ${cy} ${cx - r} ${cy}` +
  ` Q ${cx - r * 0.2} ${cy} ${cx - w} ${cy} Q ${cx} ${cy - w} ${cx} ${cy - r} Z`;

export default function FireStar({ cx, cy }: { cx: number; cy: number }) {
  const origin = { transformOrigin: `${cx}px ${cy}px` };
  return (
    <g>
      <defs>
        <radialGradient id="star-halo">
          <stop offset="0" stopColor="#a7f3d0" stopOpacity=".45" />
          <stop offset=".25" stopColor="#10b981" stopOpacity=".16" />
          <stop offset=".6" stopColor="#10b981" stopOpacity=".04" />
          <stop offset="1" stopColor="#10b981" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="star-ray" gradientUnits="userSpaceOnUse" cx={cx} cy={cy} r="46">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".3" stopColor="#d1fae5" stopOpacity=".8" />
          <stop offset="1" stopColor="#6ee7b7" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle className="star-pulse" style={origin} cx={cx} cy={cy} r="48" fill="url(#star-halo)" />
      <g className="star-pulse" style={origin}>
        <g transform={`rotate(14 ${cx} ${cy})`}>
          <path d={spikes(cx, cy, 46, 2.5)} fill="url(#star-ray)" />
          <path d={spikes(cx, cy, 18, 2)} fill="url(#star-ray)" opacity=".6" transform={`rotate(45 ${cx} ${cy})`} />
        </g>
      </g>
      <circle cx={cx} cy={cy} r="5" fill="#fff" />
    </g>
  );
}
