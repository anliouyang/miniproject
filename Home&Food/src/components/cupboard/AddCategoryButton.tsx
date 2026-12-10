import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AddCategoryButton({
  onAdd,
}: {
  onAdd: (name: string) => void;
}) {
  const { t } = useTranslation();
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState("");

  const submit = () => {
    const v = draft.trim();
    if (v) onAdd(v);
    setDraft("");
    setAdding(false);
  };

  if (!adding) {
    return (
      <Button variant="ghost" size="sm" onClick={() => setAdding(true)} className="gap-1.5">
        <Plus className="h-4 w-4" />
        {t("cupboard.addCategory")}
      </Button>
    );
  }

  return (
    <input
      autoFocus
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={submit}
      onKeyDown={(e) => {
        if (e.key === "Enter") submit();
        if (e.key === "Escape") {
          setDraft("");
          setAdding(false);
        }
      }}
      placeholder={t("cupboard.newCategory")}
      className="h-9 w-56 rounded-full border border-white/60 bg-white/70 px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
    />
  );
}
