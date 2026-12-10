import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useCreateTag } from "@/hooks/useTags";
import type { Tag, TagCategory } from "@/types/recipe";

const CATEGORIES: TagCategory[] = [
  "cuisine",
  "diet",
  "time_investment",
  "meal_type",
];

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated: (tag: Tag) => void;
};

export function CreateTagDialog({ open, onOpenChange, onCreated }: Props) {
  const { t } = useTranslation();
  const createTag = useCreateTag();
  const [category, setCategory] = useState<TagCategory>("cuisine");
  const [en, setEn] = useState("");
  const [it, setIt] = useState("");
  const [zh, setZh] = useState("");

  const complete = en.trim() && it.trim() && zh.trim();

  const reset = () => {
    setCategory("cuisine");
    setEn("");
    setIt("");
    setZh("");
  };

  const submit = async () => {
    if (!complete) return;
    const tag = await createTag.mutateAsync({
      category,
      label_en: en,
      label_it: it,
      label_zh: zh,
    });
    onCreated(tag);
    reset();
    onOpenChange(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) reset();
        onOpenChange(o);
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("tags.newTitle")}</DialogTitle>
          <DialogDescription>{t("tags.newHint")}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label>{t("tags.category")}</Label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as TagCategory)}
              className="h-11 w-full rounded-[0.75rem] border border-white/60 bg-white/50 px-3 text-sm backdrop-blur-md outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {t(`filters.${c}`)}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <Label>{t("tags.labelEn")} *</Label>
            <Input value={en} onChange={(e) => setEn(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label>{t("tags.labelIt")} *</Label>
            <Input value={it} onChange={(e) => setIt(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label>{t("tags.labelZh")} *</Label>
            <Input value={zh} onChange={(e) => setZh(e.target.value)} />
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="ghost"
            onClick={() => {
              reset();
              onOpenChange(false);
            }}
          >
            {t("form.cancel")}
          </Button>
          <Button onClick={submit} disabled={!complete || createTag.isPending}>
            {t("tags.create")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
