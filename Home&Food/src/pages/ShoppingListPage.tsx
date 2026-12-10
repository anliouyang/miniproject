import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Check,
  X,
  CheckCheck,
  Copy,
  ClipboardCheck,
  ListChecks,
  Square,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { cn } from "@/lib/utils";
import { copyText } from "@/lib/clipboard";
import { buildShoppingListText } from "@/lib/shopping-export";
import { CupboardBoard } from "@/components/cupboard/CupboardBoard";
import { EditableLabel } from "@/components/cupboard/EditableLabel";
import { TranslatedName } from "@/components/cupboard/TranslatedName";
import { MoveMenu } from "@/components/cupboard/MoveMenu";
import { useCurrentLang } from "@/hooks/useAutoTranslate";
import { formatMeasure } from "@/lib/ingredients";
import {
  useShoppingList,
  useShoppingMutations,
  useRegenerateShoppingList,
  type ShoppingItem,
} from "@/hooks/useShoppingList";
import { usePantryMutations } from "@/hooks/usePantry";
import { useCategories, useCategoryMutations } from "@/hooks/useCategories";
import { useUndoStack } from "@/hooks/useUndoStack";

export function ShoppingListPage() {
  const { t } = useTranslation();
  const lang = useCurrentLang();
  const { data: items = [], isLoading } = useShoppingList();
  const { data: categories = [] } = useCategories();
  const {
    toggle,
    setAllChecked,
    addManual,
    rename,
    setCategory,
    remove,
    clearChecked,
    clearAll,
    restore,
  } = useShoppingMutations();
  const [confirmingClear, setConfirmingClear] = useState(false);
  const pantry = usePantryMutations();
  const cat = useCategoryMutations();
  const regen = useRegenerateShoppingList();
  const regenerated = useRef(false);
  const undoStack = useUndoStack();

  // Sync the auto portion with the current plan + pantry when the page opens.
  useEffect(() => {
    if (regenerated.current) return;
    regenerated.current = true;
    regen.mutate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const anyChecked = items.some((i) => i.checked);
  const allChecked = items.length > 0 && items.every((i) => i.checked);

  // One press for the whole list. Ticking stocks the pantry just as ticking
  // rows one at a time does, so undo has to take those pantry rows back out.
  const handleSelectAll = async () => {
    const checked = !allChecked;
    try {
      const { changed, pantryItemIds } = await setAllChecked.mutateAsync(checked);
      if (!changed.length) return;
      undoStack.push({
        label: t(
          checked ? "shopping.actionSelectedAll" : "shopping.actionDeselectedAll",
          { count: changed.length },
        ),
        undo: async () => {
          await restore.mutateAsync(changed);
          for (const id of pantryItemIds) await pantry.remove.mutateAsync(id);
        },
      });
    } catch {
      /* the mutation surfaces its own error state */
    }
  };

  // Export copies the whole list, not the search-filtered view — same as
  // "Done", which also acts on everything.
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle",
  );
  const copyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const handleExport = async () => {
    const text = await buildShoppingListText({
      items,
      categories,
      lang,
      unfiledLabel: t("cupboard.unfiled"),
    });
    setCopyState((await copyText(text)) ? "copied" : "failed");
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopyState("idle"), 2000);
  };

  const rawName = (item: ShoppingItem) =>
    lang === "it"
      ? (item.name_it ?? "")
      : lang === "zh"
        ? (item.name_zh ?? "")
        : item.name_en;

  /**
   * Every edit records how to put the row back. `restore` upserts the whole
   * snapshot, so one inverse covers deletes, renames, moves and ticks alike.
   */
  const track = useCallback(
    (item: ShoppingItem, action: string) =>
      undoStack.push({
        label: t(action, { name: rawName(item) || item.name_en }),
        undo: () => restore.mutateAsync([item]),
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [undoStack.push, restore, t, lang],
  );

  // Ticking an item also stocks the pantry, so undoing it has to take that
  // pantry row back out — but only if the tick is what created it.
  const handleToggle = async (item: ShoppingItem) => {
    try {
      const { pantryItemId } = await toggle.mutateAsync(item);
      undoStack.push({
        label: t(
          item.checked ? "cupboard.actionUnchecked" : "cupboard.actionChecked",
          { name: rawName(item) || item.name_en },
        ),
        undo: async () => {
          await restore.mutateAsync([item]);
          if (pantryItemId) await pantry.remove.mutateAsync(pantryItemId);
        },
      });
    } catch {
      /* the mutation surfaces its own error state */
    }
  };

  const handleAdd = async (category_id: string, name: string) => {
    try {
      const id = await addManual.mutateAsync({ name, category_id, lang });
      undoStack.push({
        label: t("cupboard.actionAdded", { name }),
        undo: () => remove.mutateAsync(id),
      });
    } catch {
      /* the mutation surfaces its own error state */
    }
  };

  const handleClearChecked = async () => {
    try {
      const cleared = await clearChecked.mutateAsync();
      if (cleared.length)
        undoStack.push({
          label: t("cupboard.actionCleared", { count: cleared.length }),
          undo: () => restore.mutateAsync(cleared),
        });
    } catch {
      /* the mutation surfaces its own error state */
    }
  };

  // Wiping the list is still just a pile of removals, so it goes on the undo
  // stack like any other — `restore` puts the rows back and lifts the
  // dismissals that kept the auto ones from regenerating.
  const handleClearAll = async () => {
    try {
      const cleared = await clearAll.mutateAsync();
      setConfirmingClear(false);
      if (cleared.length)
        undoStack.push({
          label: t("shopping.actionClearedAll", { count: cleared.length }),
          undo: () => restore.mutateAsync(cleared),
        });
    } catch {
      /* the mutation surfaces its own error state */
    }
  };

  const renderRow = (item: ShoppingItem) => {
    const measure = formatMeasure(item.quantity, item.unit);
    return (
      <div className="glass flex items-center gap-2 rounded-[0.9rem] px-3 py-2">
        <button
          onClick={() => handleToggle(item)}
          className={cn(
            "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors",
            item.checked
              ? "border-secondary bg-secondary text-secondary-foreground"
              : "border-black/20 hover:border-secondary",
          )}
          aria-label={item.checked ? t("shopping.uncheck") : t("shopping.check")}
        >
          {item.checked && <Check className="h-4 w-4" />}
        </button>

        <div className="flex flex-1 items-baseline gap-2">
          <EditableLabel
            value={rawName(item)}
            onSave={(name) => {
              track(item, "cupboard.actionRenamed");
              rename.mutate({ id: item.id, name, lang });
            }}
            className={cn(item.checked && "text-muted-foreground line-through")}
            display={
              <TranslatedName
                en={item.name_en}
                it={item.name_it}
                zh={item.name_zh}
              />
            }
          />
          {measure && (
            <span className="text-xs text-muted-foreground">{measure}</span>
          )}
        </div>

        <MoveMenu
          categories={categories}
          currentCategoryId={item.category_id}
          onMove={(category_id) => {
            track(item, "cupboard.actionMoved");
            setCategory.mutate({ id: item.id, category_id });
          }}
        />
        <button
          onClick={() => {
            track(item, "cupboard.actionRemoved");
            remove.mutate(item.id);
          }}
          className="shrink-0 rounded-full p-1 text-muted-foreground hover:text-destructive"
          aria-label={t("form.remove")}
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-widest text-terracotta">
          {t("shopping.subtitle")}
        </p>
        <h1 className="font-headline text-5xl font-medium text-primary sm:text-6xl">
          {t("shopping.title")}
        </h1>
        <p className="text-muted-foreground">{t("shopping.hint")}</p>
      </header>

      {isLoading ? (
        <p className="text-muted-foreground">…</p>
      ) : (
        <CupboardBoard
          categories={categories}
          items={items}
          itemLayout="rows"
          storageKey="shopping"
          renderItem={renderRow}
          searchText={(i) =>
            [i.name_en, i.name_it, i.name_zh].filter(Boolean).join(" ")
          }
          undo={{
            onUndo: undoStack.undo,
            canUndo: undoStack.canUndo,
            busy: undoStack.undoing,
            nextLabel: undoStack.nextLabel,
          }}
          onItemMove={(id, category_id) => {
            const item = items.find((i) => i.id === id);
            if (item) track(item, "cupboard.actionMoved");
            setCategory.mutate({ id, category_id });
          }}
          onAddItem={handleAdd}
          onAddCategory={(input) => cat.add.mutate(input)}
          onUpdateCategory={(id, input) => cat.update.mutate({ id, ...input })}
          onRenameCategory={(id, name) => cat.rename.mutate({ id, name, lang })}
          onDeleteCategory={(id) => cat.remove.mutate(id)}
          onReorderCategories={(ids) => cat.reorder.mutate(ids)}
          topRight={
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSelectAll}
                disabled={items.length === 0 || setAllChecked.isPending}
                className="gap-1.5"
              >
                {allChecked ? (
                  <Square className="h-4 w-4" />
                ) : (
                  <ListChecks className="h-4 w-4" />
                )}
                {allChecked
                  ? t("shopping.deselectAll")
                  : t("shopping.selectAll")}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleExport}
                disabled={items.length === 0}
                className="gap-1.5"
              >
                {copyState === "copied" ? (
                  <ClipboardCheck className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {copyState === "copied"
                  ? t("shopping.copied")
                  : copyState === "failed"
                    ? t("shopping.copyFailed")
                    : t("shopping.export")}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setConfirmingClear(true)}
                disabled={items.length === 0 || clearAll.isPending}
                className="gap-1.5"
              >
                <Trash2 className="h-4 w-4" />
                {t("shopping.clearAll")}
              </Button>
              <Button
                variant="terracotta"
                size="sm"
                onClick={handleClearChecked}
                disabled={!anyChecked || clearChecked.isPending}
                className="gap-1.5"
              >
                <CheckCheck className="h-4 w-4" />
                {t("shopping.done")}
              </Button>
            </>
          }
        />
      )}

      <ConfirmDialog
        open={confirmingClear}
        onOpenChange={setConfirmingClear}
        title={t("shopping.clearAllTitle")}
        description={t("shopping.clearAllConfirm", { count: items.length })}
        warning={t("shopping.clearAllWarning")}
        confirmLabel={t("shopping.clearAllAction")}
        pending={clearAll.isPending}
        onConfirm={handleClearAll}
      />
    </div>
  );
}
