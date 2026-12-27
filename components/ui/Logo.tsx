/** Marca APSIS "Trayectoria": arco de 270° y cuerpo esmeralda. */
export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="7 7 86 86" fill="none" aria-hidden>
      <path d="M50 14A36 36 0 1 0 86 50" stroke="#fff" strokeWidth="14" strokeLinecap="round" />
      <circle cx="76" cy="24" r="11" fill="#10b981" />
    </svg>
  );
}
