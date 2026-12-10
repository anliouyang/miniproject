import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowLeft, Plus, Trash2, ArrowUp, ArrowDown, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs } from "@/components/ui/tabs";
import { CreateTagDialog } from "@/components/recipes/CreateTagDialog";
import { useTags } from "@/hooks/useTags";
import {
  useCreateRecipe,
  useUpdateRecipe,
  type RecipeFormData,
  type IngredientInput,
} from "@/hooks/useRecipeMutations";
import { uploadRecipePhoto, removeRecipePhoto } from "@/lib/storage";
import { pickField, type Lang } from "@/lib/pick-lang";
import type { Recipe, Tag, TagCategory } from "@/types/recipe";

const LANG_TABS: { value: Lang; label: string }[] = [
  { value: "en", label: "EN" },
  { value: "it", label: "IT" },
  { value: "zh", label: "中文" },
];
const CATEGORY_ORDER: TagCategory[] = [
  "cuisine",
  "diet",
  "time_investment",
  "meal_type",
];

type IngRow = {
  name_en: string;
  name_it: string;
  name_zh: string;
  quantity: string;
  unit: string;
};

type Props = {
  recipe?: Recipe | null;
  onDone: () => void;
  initialLang?: Lang;
};

export function RecipeForm({ recipe, onDone, initialLang }: Props) {
  const { t, i18n } = useTranslation();
  const uiLang = i18n.language.slice(0, 2) as Lang;
  const { data: allTags = [] } = useTags();
  const createRecipe = useCreateRecipe();
  const updateRecipe = useUpdateRecipe();
  const isEdit = !!recipe;

  const [lang, setLang] = useState<Lang>(initialLang ?? "en");
  const [titles, setTitles] = useState({
    en: recipe?.title_en ?? "",
    it: recipe?.title_it ?? "",
    zh: recipe?.title_zh ?? "",
  });
  const [steps, setSteps] = useState({
    en: recipe?.steps_en ?? "",
    it: recipe?.steps_it ?? "",
    zh: recipe?.steps_zh ?? "",
  });
  const [ings, setIngs] = useState<IngRow[]>(
    recipe?.ingredient_lines.map((l) => ({
      name_en: l.name_en,
      name_it: l.name_it ?? "",
      name_zh: l.name_zh ?? "",
      quantity: l.quantity != null ? String(l.quantity) : "",
      unit: l.unit ?? "",
    })) ?? [],
  );
  const [tagIds, setTagIds] = useState<Set<string>>(
    new Set(recipe?.tags.map((x) => x.id) ?? []),
  );
  const [photos, setPhotos] = useState<string[]>(
    recipe?.photos.map((p) => p.url) ?? [],
  );
  const [removed, setRemoved] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [tagDialogOpen, setTagDialogOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const tagsByCat = useMemo(() => {
    const groups: Record<TagCategory, Tag[]> = {
      cuisine: [],
      diet: [],
      time_investment: [],
      meal_type: [],
    };
    for (const tag of allTags) {
      const c = tag.category as TagCategory;
      if (groups[c]) groups[c].push(tag);
    }
    return groups;
  }, [allTags]);

  const canSave = titles.en.trim() && steps.en.trim();

  // -- ingredient helpers --
  const setIng = (i: number, patch: Partial<IngRow>) =>
    setIngs((prev) => prev.map((r, idx) => (idx === i ? { ...r, ...patch } : r)));
  const addIng = () =>
    setIngs((prev) => [
      ...prev,
      { name_en: "", name_it: "", name_zh: "", quantity: "", unit: "" },
    ]);
  const removeIng = (i: number) =>
    setIngs((prev) => prev.filter((_, idx) => idx !== i));
  const moveIng = (i: number, dir: -1 | 1) =>
    setIngs((prev) => {
      const next = [...prev];
      const j = i + dir;
      if (j < 0 || j >= next.length) return prev;
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });

  const toggleTag = (id: string) =>
    setTagIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const onFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    setUploading(true);
    setError(null);
    try {
      for (const file of Array.from(files)) {
        const url = await uploadRecipePhoto(file);
        setPhotos((prev) => [...prev, url]);
      }
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setUploading(false);
    }
  };

  const removePhoto = (url: string) => {
    setPhotos((prev) => prev.filter((u) => u !== url));
    setRemoved((prev) => [...prev, url]);
  };

  const buildForm = (): RecipeFormData => ({
    title_en: titles.en,
    title_it: titles.it || null,
    title_zh: titles.zh || null,
    steps_en: steps.en,
    steps_it: steps.it || null,
    steps_zh: steps.zh || null,
    ingredients: ings
      .filter((r) => r.name_en.trim())
      .map<IngredientInput>((r) => ({
        name_en: r.name_en,
        name_it: r.name_it || null,
        name_zh: r.name_zh || null,
        quantity: r.quantity.trim() === "" ? null : Number(r.quantity),
        unit: r.unit || null,
      })),
    tagIds: [...tagIds],
    photoUrls: photos,
  });

  const save = async () => {
    if (!canSave) return;
    setError(null);
    try {
      if (isEdit && recipe) {
        await updateRecipe.mutateAsync({
          id: recipe.id,
          form: buildForm(),
          removedPhotoUrls: removed,
        });
      } else {
        await createRecipe.mutateAsync(buildForm());
        // Clean any photos that were uploaded then removed before first save.
        await Promise.all(removed.map((u) => removeRecipePhoto(u)));
      }
      onDone();
    } catch (e) {
      setError((e as Error).message);
    }
  };

  const saving = createRecipe.isPending || updateRecipe.isPending;
  const nameKey = `name_${lang}` as const;

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="sm" onClick={onDone} className="gap-1.5">
          <ArrowLeft className="h-4 w-4" />
          {t("recipes.back")}
        </Button>
        <Tabs items={LANG_TABS} value={lang} onValueChange={setLang} />
      </div>

      <h1 className="font-headline text-4xl font-medium text-primary">
        {isEdit ? t("recipes.editTitle") : t("recipes.newTitle")}
      </h1>

      {/* Title + steps for the active language */}
      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label>
            {t("form.title")} ({lang.toUpperCase()}){lang === "en" ? " *" : ""}
          </Label>
          <Input
            value={titles[lang]}
            onChange={(e) => setTitles({ ...titles, [lang]: e.target.value })}
            placeholder={lang === "en" ? "" : t("form.optionalLang")}
          />
        </div>
        <div className="space-y-1.5">
          <Label>
            {t("form.steps")} ({lang.toUpperCase()}){lang === "en" ? " *" : ""}
          </Label>
          <Textarea
            className="min-h-40"
            value={steps[lang]}
            onChange={(e) => setSteps({ ...steps, [lang]: e.target.value })}
            placeholder={t("form.stepsHint")}
          />
        </div>
      </div>

      {/* Ingredients */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>
            {t("recipes.ingredients")} ({lang.toUpperCase()})
          </Label>
          <Button variant="ghost" size="sm" onClick={addIng} className="gap-1">
            <Plus className="h-4 w-4" />
            {t("form.addIngredient")}
          </Button>
        </div>
        {ings.length === 0 && (
          <p className="text-sm text-muted-foreground">{t("form.noIngredients")}</p>
        )}
        <div className="space-y-2">
          {ings.map((row, i) => (
            <div key={i} className="flex items-center gap-2">
              <Input
                className="flex-[3]"
                placeholder={t("form.ingredientName")}
                value={row[nameKey]}
                onChange={(e) => setIng(i, { [nameKey]: e.target.value })}
              />
              <Input
                className="flex-1"
                placeholder={t("form.qty")}
                value={row.quantity}
                inputMode="decimal"
                onChange={(e) => setIng(i, { quantity: e.target.value })}
              />
              <Input
                className="flex-1"
                placeholder={t("form.unit")}
                value={row.unit}
                onChange={(e) => setIng(i, { unit: e.target.value })}
              />
              <div className="flex shrink-0 flex-col">
                <button
                  onClick={() => moveIng(i, -1)}
                  className="text-muted-foreground hover:text-foreground disabled:opacity-30"
                  disabled={i === 0}
                  aria-label="Move up"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  onClick={() => moveIng(i, 1)}
                  className="text-muted-foreground hover:text-foreground disabled:opacity-30"
                  disabled={i === ings.length - 1}
                  aria-label="Move down"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
              </div>
              <button
                onClick={() => removeIng(i)}
                className="shrink-0 text-muted-foreground hover:text-destructive"
                aria-label={t("form.remove")}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Tags */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>{t("form.tags")}</Label>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTagDialogOpen(true)}
            className="gap-1"
          >
            <Plus className="h-4 w-4" />
            {t("tags.new")}
          </Button>
        </div>
        {CATEGORY_ORDER.map((cat) =>
          tagsByCat[cat].length === 0 ? null : (
            <div key={cat} className="space-y-1.5">
              <span className="text-xs font-medium uppercase tracking-widest text-outline">
                {t(`filters.${cat}`)}
              </span>
              <div className="flex flex-wrap gap-2">
                {tagsByCat[cat].map((tag) => {
                  const active = tagIds.has(tag.id);
                  return (
                    <button
                      key={tag.id}
                      onClick={() => toggleTag(tag.id)}
                      className={
                        "rounded-full border px-4 py-1.5 text-sm font-medium transition-all " +
                        (active
                          ? "border-primary/20 bg-primary/10 text-primary"
                          : "border-black/10 text-muted-foreground hover:bg-white/40")
                      }
                    >
                      {pickField(tag, "label", uiLang)}
                    </button>
                  );
                })}
              </div>
            </div>
          ),
        )}
      </section>

      {/* Photos */}
      <section className="space-y-3">
        <Label>{t("form.photos")}</Label>
        <div className="flex flex-wrap gap-3">
          {photos.map((url) => (
            <div key={url} className="relative">
              <img
                src={url}
                alt=""
                className="h-24 w-24 rounded-[1rem] object-cover shadow"
              />
              <button
                onClick={() => removePhoto(url)}
                className="absolute -right-2 -top-2 rounded-full bg-destructive p-1 text-destructive-foreground shadow"
                aria-label={t("form.remove")}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
          <label className="flex h-24 w-24 cursor-pointer items-center justify-center rounded-[1rem] border border-dashed border-black/20 text-muted-foreground hover:bg-white/40">
            {uploading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Plus className="h-6 w-6" />
            )}
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => onFiles(e.target.files)}
            />
          </label>
        </div>
      </section>

      {error && (
        <p className="rounded-[0.75rem] bg-destructive/10 px-4 py-2 text-sm text-destructive">
          {error}
        </p>
      )}

      <div className="flex justify-end gap-2 pb-4">
        <Button variant="ghost" onClick={onDone}>
          {t("form.cancel")}
        </Button>
        <Button onClick={save} disabled={!canSave || saving || uploading}>
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}
          {t("form.save")}
        </Button>
      </div>

      <CreateTagDialog
        open={tagDialogOpen}
        onOpenChange={setTagDialogOpen}
        onCreated={(tag) => toggleTag(tag.id)}
      />
    </div>
  );
}
