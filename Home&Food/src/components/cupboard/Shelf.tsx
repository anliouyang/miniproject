import { useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import {
  Plus,
  X,
  Boxes,
  ChevronDown,
  ChevronRight,
  GripVertical,
  Palette,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { EditableLabel } from "@/components/cupboard/EditableLabel";
import { TranslatedName } from "@/components/cupboard/TranslatedName";
import { useCurrentLang } from "@/hooks/useAutoTranslate";
import { resolveIcon } from "@/lib/categories";
import type { Category } from "@/hooks/useCategories";

type Props = {
  category: Category | null; // null = the loose "Unfiled" shelf
  children: ReactNode;
  empty: boolean;
  collapsed: boolean;
  onToggleCollapse: () => void;
  onDropItem: (itemId: string) => void;
  onReorderDrop?: (draggedCategoryId: string) => void;
  onRename?: (name: string) => void;
  onDelete?: () => void;
  onAddItem?: (name: string) => void;
  onEdit?: () => void;
};

export function Shelf({
  category,
  children,
  empty,
  collapsed,
  onToggleCollapse,
  onDropItem,
  onReorderDrop,
  onRename,
  onDelete,
  onAddItem,
  onEdit,
}: Props) {
  const { t } = useTranslation();
  const [hover, setHover] = useState(false);
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState("");

  const lang = useCurrentLang();
  const Icon = category ? resolveIcon(category.icon, category.name) : Boxes;
  const color = category?.color ?? "#a8a29e";
  // Raw text for the current language (seeds the inline editor).
  const displayName = !category
    ? ""
    : lang === "it"
      ? (category.name_it ?? "")
      : lang === "zh"
        ? (category.name_zh ?? "")
        : category.name;

  const submitAdd = () => {
    const v = draft.trim();
    if (v && onAddItem) onAddItem(v);
    setDraft("");
    setAdding(false);
  };

  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-[1.25rem] border bg-white/30 transition-colors",
        hover ? "border-secondary ring-2 ring-secondary/40" : "border-black/10",
      )}
      onDragOver={(e) => {
        e.preventDefault();
        setHover(true);
      }}
      onDragLeave={() => setHover(false)}
      onDrop={(e) => {
        e.preventDefault();
        setHover(false);
        const shelfId = e.dataTransfer.getData("application/x-shelf");
        if (shelfId) {
          onReorderDrop?.(shelfId);
          return;
        }
        const itemId = e.dataTransfer.getData("text/plain");
        if (itemId) onDropItem(itemId);
      }}
    >
      {/* Colored header bar */}
      <div
        className="flex items-center gap-1.5 px-3 py-2.5"
        style={{ backgroundColor: `${color}33` }}
      >
        {category && (
          <div
            draggable
            onDragStart={(e) => {
              e.dataTransfer.setData("application/x-shelf", category.id);
              e.dataTransfer.effectAllowed = "move";
            }}
            className="-ml-1 cursor-grab text-muted-foreground/60 hover:text-foreground active:cursor-grabbing"
            aria-label={t("cupboard.reorder")}
            title={t("cupboard.reorder")}
          >
            <GripVertical className="h-4 w-4" />
          </div>
        )}
        <Icon className="h-4 w-4 shrink-0" style={{ color }} />
        <span className="flex-1 truncate font-headline text-lg text-foreground">
          {category && onRename ? (
            <EditableLabel
              value={displayName}
              onSave={onRename}
              display={
                <TranslatedName
                  en={category.name}
                  it={category.name_it}
                  zh={category.name_zh}
                />
              }
            />
          ) : (
            t("cupboard.unfiled")
          )}
        </span>

        <button
          onClick={onToggleCollapse}
          className="rounded-full p-1 text-muted-foreground hover:bg-black/5 hover:text-foreground"
          aria-label={collapsed ? t("cupboard.expand") : t("cupboard.collapse")}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </button>
        {category && onAddItem && (
          <button
            onClick={() => {
              if (collapsed) onToggleCollapse();
              setAdding((a) => !a);
            }}
            className="rounded-full p-1 text-muted-foreground hover:bg-black/5 hover:text-foreground"
            aria-label={t("cupboard.addItem")}
          >
            <Plus className="h-4 w-4" />
          </button>
        )}
        {category && onEdit && (
          <button
            onClick={onEdit}
            className="rounded-full p-1 text-muted-foreground hover:bg-black/5 hover:text-foreground"
            aria-label={t("cupboard.editCategory")}
          >
            <Palette className="h-4 w-4" />
          </button>
        )}
        {category && onDelete && (
          <button
            onClick={onDelete}
            className="rounded-full p-1 text-muted-foreground hover:bg-black/5 hover:text-destructive"
            aria-label={t("cupboard.deleteCategory")}
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {!collapsed && (
        <div className="flex flex-1 flex-col gap-2 p-3">
          {adding && (
            <input
              autoFocus
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onBlur={submitAdd}
              onKeyDown={(e) => {
                if (e.key === "Enter") submitAdd();
                if (e.key === "Escape") {
                  setDraft("");
                  setAdding(false);
                }
              }}
              placeholder={t("cupboard.itemName")}
              className="w-full rounded-[0.75rem] border border-white/60 bg-white/70 px-3 py-1.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
            />
          )}
          {empty && !adding ? (
            <p className="px-1 py-2 text-xs text-muted-foreground/70">
              {t("cupboard.emptyShelf")}
            </p>
          ) : (
            children
          )}
        </div>
      )}
    </div>
  );
}
