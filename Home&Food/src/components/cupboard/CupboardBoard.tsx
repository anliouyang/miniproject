import { useMemo, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Plus, Search, Undo2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Shelf } from "@/components/cupboard/Shelf";
import { CategoryDialog } from "@/components/cupboard/CategoryDialog";
import { useCollapsedShelves } from "@/hooks/useCollapsedShelves";
import type { Category, CategoryInput } from "@/hooks/useCategories";

type HasCategory = { id: string; category_id: string | null };

type Props<T extends HasCategory> = {
  categories: Category[];
  items: T[];
  renderItem: (item: T) => ReactNode;
  onItemMove: (itemId: string, categoryId: string | null) => void;
  onAddItem: (categoryId: string, name: string) => void;
  onAddCategory: (input: CategoryInput) => void;
  onUpdateCategory: (id: string, input: CategoryInput) => void;
  onRenameCategory: (id: string, name: string) => void;
  onDeleteCategory: (id: string) => void;
  onReorderCategories: (orderedIds: string[]) => void;
  /** localStorage namespace for collapse state (e.g. "pantry"). */
  storageKey: string;
  topRight?: ReactNode;
  itemLayout?: "chips" | "rows";
  /** Everything an item can be found by — all three name columns. */
  searchText: (item: T) => string;
  /** Step back through this page's recent edits. */
  undo?: {
    onUndo: () => void;
    canUndo: boolean;
    busy: boolean;
    /** What the next press would reverse. */
    nextLabel?: string;
  };
};

export function CupboardBoard<T extends HasCategory>({
  categories,
  items,
  renderItem,
  onItemMove,
  onAddItem,
  onAddCategory,
  onUpdateCategory,
  onRenameCategory,
  onDeleteCategory,
  onReorderCategories,
  storageKey,
  topRight,
  itemLayout = "chips",
  searchText,
  undo,
}: Props<T>) {
  const { t } = useTranslation();
  const { isCollapsed, toggle } = useCollapsedShelves(storageKey);
  const [dialog, setDialog] = useState<
    { mode: "create" } | { mode: "edit"; category: Category } | null
  >(null);
  const [query, setQuery] = useState("");

  const searching = query.trim().length > 0;
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return items;
    return items.filter((item) =>
      searchText(item).toLowerCase().includes(needle),
    );
  }, [items, query, searchText]);

  const grouped = new Map<string | null, T[]>();
  for (const item of visible) {
    const key = item.category_id;
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key)!.push(item);
  }
  const unfiled = grouped.get(null) ?? [];

  const draggable = (item: T) => (
    <div
      key={item.id}
      draggable
      onDragStart={(e) => e.dataTransfer.setData("text/plain", item.id)}
      className="cursor-grab active:cursor-grabbing"
    >
      {renderItem(item)}
    </div>
  );

  const layoutClass =
    itemLayout === "chips" ? "flex flex-wrap gap-2" : "flex flex-col gap-2";
  const container = (list: T[]) => (
    <div className={layoutClass}>{list.map(draggable)}</div>
  );

  // Move `draggedId` into `targetId`'s slot and persist the new order.
  const reorder = (draggedId: string, targetId: string) => {
    if (draggedId === targetId) return;
    const ids = categories.map((c) => c.id);
    const from = ids.indexOf(draggedId);
    const to = ids.indexOf(targetId);
    if (from < 0 || to < 0) return;
    const next = ids.filter((id) => id !== draggedId);
    next.splice(next.indexOf(targetId), 0, draggedId);
    onReorderCategories(next);
  };

  // While searching, only shelves holding a hit are worth showing, and they
  // open regardless of how they were left collapsed.
  const shownCategories = searching
    ? categories.filter((c) => (grouped.get(c.id) ?? []).length > 0)
    : categories;
  const nothingFound = searching && visible.length === 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setDialog({ mode: "create" })}
          className="gap-1.5"
        >
          <Plus className="h-4 w-4" />
          {t("cupboard.addCategory")}
        </Button>

        <div className="relative min-w-48 flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Escape" && setQuery("")}
            placeholder={t("cupboard.searchPlaceholder")}
            aria-label={t("cupboard.searchPlaceholder")}
            className="w-full rounded-full border border-white/60 bg-white/70 py-1.5 pl-9 pr-8 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
          />
          {searching && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground"
              aria-label={t("cupboard.clearSearch")}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="ml-auto flex items-center gap-2">
          {undo && (
            <Button
              variant="ghost"
              size="sm"
              onClick={undo.onUndo}
              disabled={!undo.canUndo || undo.busy}
              title={
                undo.nextLabel
                  ? t("cupboard.undoWhat", { what: undo.nextLabel })
                  : t("cupboard.undo")
              }
              className="gap-1.5"
            >
              <Undo2 className="h-4 w-4" />
              {t("cupboard.undo")}
            </Button>
          )}
          {topRight}
        </div>
      </div>

      {nothingFound ? (
        <p className="text-sm text-muted-foreground">
          {t("cupboard.noMatch", { query: query.trim() })}
        </p>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {shownCategories.map((cat) => {
              const catItems = grouped.get(cat.id) ?? [];
              return (
                <Shelf
                  key={cat.id}
                  category={cat}
                  empty={catItems.length === 0}
                  collapsed={!searching && isCollapsed(cat.id)}
                  onToggleCollapse={() => toggle(cat.id)}
                  onDropItem={(id) => onItemMove(id, cat.id)}
                  onReorderDrop={(draggedId) => reorder(draggedId, cat.id)}
                  onRename={(name) => onRenameCategory(cat.id, name)}
                  onDelete={() => onDeleteCategory(cat.id)}
                  onAddItem={(name) => onAddItem(cat.id, name)}
                  onEdit={() => setDialog({ mode: "edit", category: cat })}
                >
                  {container(catItems)}
                </Shelf>
              );
            })}
          </div>

          {/* Loose "Unfiled" area — always a drop target so items can be
              un-filed, but hidden while searching if nothing there matches. */}
          {(!searching || unfiled.length > 0) && (
            <Shelf
              category={null}
              empty={unfiled.length === 0}
              collapsed={!searching && isCollapsed("__unfiled")}
              onToggleCollapse={() => toggle("__unfiled")}
              onDropItem={(id) => onItemMove(id, null)}
            >
              {container(unfiled)}
            </Shelf>
          )}
        </>
      )}

      {dialog && (
        <CategoryDialog
          open
          onOpenChange={(o) => !o && setDialog(null)}
          category={dialog.mode === "edit" ? dialog.category : null}
          onSubmit={(input) => {
            if (dialog.mode === "edit") {
              onUpdateCategory(dialog.category.id, input);
            } else {
              onAddCategory(input);
            }
          }}
        />
      )}
    </div>
  );
}
