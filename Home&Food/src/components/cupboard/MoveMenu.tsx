import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowLeftRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Category } from "@/hooks/useCategories";

type Props = {
  categories: Category[];
  currentCategoryId: string | null;
  onMove: (categoryId: string | null) => void;
};

/** Touch-friendly "move to…" fallback for drag-and-drop. */
export function MoveMenu({ categories, currentCategoryId, onMove }: Props) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const choose = (id: string | null) => {
    onMove(id);
    setOpen(false);
  };

  const options: { id: string | null; label: string }[] = [
    ...categories.map((c) => ({ id: c.id as string | null, label: c.name })),
    { id: null, label: t("cupboard.unfiled") },
  ];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="rounded-full p-1 text-muted-foreground hover:text-foreground"
        aria-label={t("cupboard.moveTo")}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <ArrowLeftRight className="h-3.5 w-3.5" />
      </button>
      {open && (
        <div
          role="menu"
          className="glass absolute right-0 z-30 mt-1 max-h-64 w-52 overflow-y-auto rounded-[1rem] p-1 shadow-lg"
        >
          {options.map((o) => (
            <button
              key={o.id ?? "__unfiled"}
              role="menuitem"
              onClick={() => choose(o.id)}
              className={cn(
                "flex w-full items-center justify-between gap-2 rounded-lg px-3 py-1.5 text-left text-sm hover:bg-black/5",
                o.id === currentCategoryId
                  ? "font-semibold text-foreground"
                  : "text-muted-foreground",
              )}
            >
              <span className="truncate">{o.label}</span>
              {o.id === currentCategoryId && <Check className="h-3.5 w-3.5" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
