/** TJ STORE mark: an eight-point zellige star (khatam) with the TJ monogram. */
export function BrandMark({ className = "size-10", inverted = false }: { className?: string; inverted?: boolean }) {
  const star = inverted ? "#ffffff" : "var(--brand)";
  const text = inverted ? "#0f6b4f" : "var(--brand-fg)";
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <g fill={star}>
        <rect x="9" y="9" width="30" height="30" rx="5" />
        <rect x="9" y="9" width="30" height="30" rx="5" transform="rotate(45 24 24)" />
      </g>
      <circle cx="24" cy="24" r="12.5" fill="none" stroke="var(--star)" strokeWidth="1.6" />
      <text x="24" y="24" dy="0.36em" textAnchor="middle" fontSize="13" fontWeight="700" fill={text} style={{ fontFamily: "var(--font-readex), sans-serif", letterSpacing: "-0.02em" }}>
        TJ
      </text>
    </svg>
  );
}
