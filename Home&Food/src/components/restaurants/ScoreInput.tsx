import { cn } from "@/lib/utils";

type Props = {
  label: string;
  value: number; // 0 = unset, else 1–5
  onChange: (value: number) => void;
};

/** A 1–5 rating row (cumulative fill, star-like) for a single visit dimension. */
export function ScoreInput({ label, value, onChange }: Props) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm text-foreground">{label}</span>
      <div className="flex gap-1.5" role="radiogroup" aria-label={label}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            onClick={() => onChange(n)}
            className={cn(
              "h-8 w-8 rounded-full border text-sm font-semibold transition-all",
              value >= n
                ? "border-secondary bg-secondary text-secondary-foreground"
                : "border-black/15 text-muted-foreground hover:border-secondary",
            )}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}
