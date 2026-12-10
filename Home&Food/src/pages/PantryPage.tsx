import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { X } from "lucide-react";
import { CupboardBoard } from "@/components/cupboard/CupboardBoard";
import { EditableLabel } from "@/components/cupboard/EditableLabel";
import { TranslatedName } from "@/components/cupboard/TranslatedName";
import { MoveMenu } from "@/components/cupboard/MoveMenu";
import { usePantry, usePantryMutations, type PantryItem } from "@/hooks/usePantry";
import { useCategories, useCategoryMutations } from "@/hooks/useCategories";
import { useCurrentLang } from "@/hooks/useAutoTranslate";
import { useUndoStack } from "@/hooks/useUndoStack";

export function PantryPage() {
  const { t } = useTranslation();
  const lang = useCurrentLang();
  const { data: items = [], isLoading } = usePantry();
  const { data: categories = [] } = useCategories();
  const { add, rename, setCategory, remove, restore } = usePantryMutations();
  const cat = useCategoryMutations();
  const undoStack = useUndoStack();

  /** Raw text for the current language (seeds the inline editor). */
  const rawName = (item: PantryItem) =>
    lang === "it"
      ? (item.name_it ?? "")
      : lang === "zh"
        ? (item.name_zh ?? "")
        : item.name_en;

  const label = (item: PantryItem) => rawName(item) || item.name_en;

  /**
   * Every edit records how to put the row back. `restore` upserts the whole
   * snapshot, so one inverse covers deletes, renames and moves alike.
   */
  const track = useCallback(
    (item: PantryItem, action: string) =>
      undoStack.push({
        label: t(action, { name: label(item) }),
        undo: () => restore.mutateAsync([item]),
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [undoStack.push, restore, t, lang],
  );

  const renderChip = (item: PantryItem) => (
    <span className="glass inline-flex items-center gap-1.5 rounded-full py-1.5 pl-3 pr-1.5 text-sm">
      <EditableLabel
        value={rawName(item)}
        onSave={(name) => {
          track(item, "cupboard.actionRenamed");
          rename.mutate({ id: item.id, name, lang });
        }}
        display={
          <TranslatedName
            en={item.name_en}
            it={item.name_it}
            zh={item.name_zh}
          />
        }
      />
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
        className="rounded-full p-0.5 text-muted-foreground hover:bg-black/5 hover:text-destructive"
        aria-label={t("form.remove")}
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </span>
  );

  const handleAdd = async (category_id: string, name: string) => {
    try {
      const id = await add.mutateAsync({ name, category_id, lang });
      if (id)
        undoStack.push({
          label: t("cupboard.actionAdded", { name }),
          undo: () => remove.mutateAsync(id),
        });
    } catch {
      /* the mutation surfaces its own error state */
    }
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-widest text-terracotta">
          {t("pantry.subtitle")}
        </p>
        <h1 className="font-headline text-5xl font-medium text-primary sm:text-6xl">
          {t("pantry.title")}
        </h1>
        <p className="text-muted-foreground">{t("pantry.hint")}</p>
      </header>

      {isLoading ? (
        <p className="text-muted-foreground">…</p>
      ) : (
        <CupboardBoard
          categories={categories}
          items={items}
          storageKey="pantry"
          renderItem={renderChip}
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
        />
      )}
    </div>
  );
}
