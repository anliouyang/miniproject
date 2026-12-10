import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  CATEGORY_PALETTE,
  ICON_OPTIONS,
  DEFAULT_ICON_KEY,
} from "@/lib/categories";
import type { Category, CategoryInput } from "@/hooks/useCategories";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Present = edit mode; absent = create mode. */
  category?: Category | null;
  onSubmit: (input: CategoryInput) => void;
};

export function CategoryDialog({
  open,
  onOpenChange,
  category,
  onSubmit,
}: Props) {
  const { t } = useTranslation();
  const isEdit = !!category;

  const [name, setName] = useState(category?.name ?? "");
  const [color, setColor] = useState(category?.color ?? CATEGORY_PALETTE[0]);
  const [icon, setIcon] = useState(category?.icon ?? DEFAULT_ICON_KEY);

  const submit = () => {
    if (!name.trim()) return;
    onSubmit({ name: name.trim(), color, icon });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {isEdit ? t("cupboard.editCategory") : t("cupboard.addCategory")}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-5">
          <div className="space-y-1.5">
            <Label>{t("cupboard.categoryName")}</Label>
            <Input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submit()}
              placeholder={t("cupboard.newCategory")}
            />
          </div>

          <div className="space-y-2">
            <Label>{t("cupboard.color")}</Label>
            <div className="flex flex-wrap gap-2">
              {CATEGORY_PALETTE.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  aria-label={c}
                  aria-pressed={color === c}
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full ring-offset-2 transition-all",
                    color === c && "ring-2 ring-foreground",
                  )}
                  style={{ backgroundColor: c }}
                >
                  {color === c && (
                    <Check className="h-4 w-4 text-white drop-shadow" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>{t("cupboard.icon")}</Label>
            <div className="flex flex-wrap gap-2">
              {ICON_OPTIONS.map(({ key, Icon }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setIcon(key)}
                  aria-label={key}
                  aria-pressed={icon === key}
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-[0.75rem] border transition-all",
                    icon === key
                      ? "border-transparent text-white"
                      : "border-black/10 text-muted-foreground hover:bg-white/50",
                  )}
                  style={icon === key ? { backgroundColor: color } : undefined}
                >
                  <Icon className="h-5 w-5" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            {t("form.cancel")}
          </Button>
          <Button onClick={submit} disabled={!name.trim()}>
            {isEdit ? t("form.save") : t("tags.create")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
