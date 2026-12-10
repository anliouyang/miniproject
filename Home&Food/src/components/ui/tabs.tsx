import { cn } from "@/lib/utils";

type TabItem<T extends string> = { value: T; label: string };

type Props<T extends string> = {
  items: TabItem<T>[];
  value: T;
  onValueChange: (value: T) => void;
  className?: string;
};

/** Lightweight segmented control (no Radix) — used for EN/IT/ZH content tabs. */
export function Tabs<T extends string>({
  items,
  value,
  onValueChange,
  className,
}: Props<T>) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-white/50 bg-white/30 p-1 backdrop-blur-md",
        className,
      )}
      role="tablist"
    >
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          role="tab"
          aria-selected={value === item.value}
          onClick={() => onValueChange(item.value)}
          className={cn(
            "rounded-full px-4 py-1.5 text-sm font-semibold transition-all",
            value === item.value
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
