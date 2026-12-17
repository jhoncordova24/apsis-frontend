import { useId } from "react";

/** Marca APSIS: ápice "A" + órbita esmeralda + cuerpo en el punto de máximo alcance. */
export default function Logo({ size = 28, glow = true }: { size?: number; glow?: boolean }) {
  const id = useId();
  return (
    <svg
      width={size * (1030 / 930)}
      height={size}
      viewBox="750 250 1030 930"
      fill="none"
      aria-label="APSIS"
      role="img"
    >
      {glow && (
        <defs>
          <filter id={id} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>
      )}
      <g transform="rotate(-30 1435 740)">
        {glow && <ellipse cx="1435" cy="740" rx="335" ry="82" stroke="#10b981" strokeWidth="22" opacity=".55" filter={`url(#${id})`} />}
        <ellipse cx="1435" cy="740" rx="335" ry="82" stroke="#7ee8c0" strokeWidth="12" />
      </g>
      <polygon fill="#fff" points="1264,273 1509,713 1424,758 1264,468 889,1153 779,1153" />
      <polygon fill="#fff" points="1596,871 1752,1153 1642,1153 1512,915" />
      <circle cx="1510" cy="814" r="48" fill="#00b37e" />
    </svg>
  );
}
