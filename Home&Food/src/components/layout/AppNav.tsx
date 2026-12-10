import { useTranslation } from "react-i18next";
import { BookOpen, Carrot, CalendarDays, ShoppingCart, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { useNav, type Page } from "@/lib/nav";

const ITEMS: { page: Page; icon: typeof BookOpen; key: string }[] = [
  { page: "planner", icon: CalendarDays, key: "nav.planner" },
  { page: "shopping", icon: ShoppingCart, key: "nav.shopping" },
  { page: "recipes", icon: BookOpen, key: "nav.recipes" },
  { page: "pantry", icon: Carrot, key: "nav.pantry" },
  { page: "restaurants", icon: Star, key: "nav.restaurants" },
];

export function AppNav() {
  const { t } = useTranslation();
  const { page, setPage } = useNav();

  return (
    <nav className="glass-bar fixed bottom-0 left-0 z-50 flex w-full items-center justify-around border-t px-2 py-2 sm:bottom-4 sm:left-1/2 sm:w-auto sm:-translate-x-1/2 sm:gap-2 sm:rounded-full sm:border sm:px-3 sm:shadow-lg">
      {ITEMS.map(({ page: p, icon: Icon, key }) => {
        const active = page === p;
        return (
          <button
            key={p}
            onClick={() => setPage(p)}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex flex-col items-center gap-1 rounded-2xl px-3 py-1.5 text-[11px] font-medium transition-all sm:flex-row sm:gap-2 sm:rounded-full sm:px-4 sm:text-sm",
              active
                ? "text-secondary sm:bg-primary sm:text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon
              className="h-5 w-5"
              strokeWidth={active ? 2.25 : 1.75}
            />
            <span>{t(key)}</span>
          </button>
        );
      })}
    </nav>
  );
}
