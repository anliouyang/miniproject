import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Loader2, AlertTriangle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  useDeleteRecipe,
  countPlanSlotsForRecipe,
} from "@/hooks/useRecipeMutations";
import { pickField, type Lang } from "@/lib/pick-lang";
import type { Recipe } from "@/types/recipe";

type Props = {
  recipe: Recipe;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDeleted: () => void;
};

export function DeleteRecipeDialog({
  recipe,
  open,
  onOpenChange,
  onDeleted,
}: Props) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language.slice(0, 2) as Lang;
  const deleteRecipe = useDeleteRecipe();
  const [planCount, setPlanCount] = useState<number | null>(null);

  useEffect(() => {
    if (!open) return;
    setPlanCount(null);
    countPlanSlotsForRecipe(recipe.id)
      .then(setPlanCount)
      .catch(() => setPlanCount(0));
  }, [open, recipe.id]);

  const confirm = async () => {
    await deleteRecipe.mutateAsync(recipe.id);
    onOpenChange(false);
    onDeleted();
  };

  const title = pickField(recipe, "title", lang);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("recipes.deleteTitle")}</DialogTitle>
          <DialogDescription>
            {t("recipes.deleteConfirm", { title })}
          </DialogDescription>
        </DialogHeader>

        {planCount != null && planCount > 0 && (
          <div className="flex items-start gap-2 rounded-[0.75rem] bg-secondary/20 px-4 py-3 text-sm text-secondary-foreground">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{t("recipes.deletePlanWarning", { count: planCount })}</span>
          </div>
        )}

        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            {t("form.cancel")}
          </Button>
          <Button
            variant="terracotta"
            onClick={confirm}
            disabled={deleteRecipe.isPending}
            className="bg-destructive text-destructive-foreground"
          >
            {deleteRecipe.isPending && (
              <Loader2 className="h-4 w-4 animate-spin" />
            )}
            {t("recipes.deleteAction")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
