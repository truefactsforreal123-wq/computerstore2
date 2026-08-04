import { Star } from "lucide-react";

export function Rating({ value, count }: { value: number; count?: number }) {
  return (
    <span className="rating" aria-label={`التقييم ${value} من ٥${count ? `، ${count} مراجعة` : ""}`}>
      <Star size={14} fill="currentColor" aria-hidden="true" />
      <strong>{value.toFixed(1)}</strong>
      {count !== undefined && <span>({count})</span>}
    </span>
  );
}
