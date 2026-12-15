import { Star } from "lucide-react";

/** Star rating. Only ever pass real values computed from approved reviews (see lib/reviews.ts). */
export function Rating({ value, count, label, size = 14, hideValue = false }: { value: number; count?: number; label?: string; size?: number; hideValue?: boolean }) {
  return (
    <div className="flex items-center gap-1.5 text-sm">
      <div className="flex" role="img" aria-label={`${value} / 5`}>
        {[1, 2, 3, 4, 5].map((i) => {
          const fill = Math.max(0, Math.min(1, value - (i - 1)));
          return (
            <span key={i} className="relative inline-block" style={{ width: size, height: size }}>
              <Star width={size} height={size} className="absolute inset-0 text-line" fill="currentColor" strokeWidth={0} />
              <span className="absolute inset-y-0 start-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <Star width={size} height={size} className="text-star" fill="currentColor" strokeWidth={0} />
              </span>
            </span>
          );
        })}
      </div>
      {!hideValue && <span className="font-medium">{value.toFixed(1)}</span>}
      {count !== undefined && <span className="text-muted">({label ?? count})</span>}
    </div>
  );
}
