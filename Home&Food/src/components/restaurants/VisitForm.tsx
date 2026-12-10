import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ScoreInput } from "@/components/restaurants/ScoreInput";
import { formatISO } from "@/lib/date";
import {
  useRestaurantMutations,
  SCORE_FIELDS,
  type Visit,
  type ScoreField,
} from "@/hooks/useRestaurants";

const FIELD_LABEL: Record<ScoreField, string> = {
  score_location: "restaurants.location",
  score_environment: "restaurants.environment",
  score_service: "restaurants.service",
  score_pricing: "restaurants.pricing",
  score_taste: "restaurants.taste",
};

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  restaurantId: string;
  restaurantName: string;
  visit?: Visit | null;
};

export function VisitForm({
  open,
  onOpenChange,
  restaurantId,
  restaurantName,
  visit,
}: Props) {
  const { t } = useTranslation();
  const { addVisit, updateVisit } = useRestaurantMutations();
  const isEdit = !!visit;

  const [date, setDate] = useState(visit?.visit_date ?? formatISO(new Date()));
  const [scores, setScores] = useState<Record<ScoreField, number>>({
    score_location: visit?.score_location ?? 0,
    score_environment: visit?.score_environment ?? 0,
    score_service: visit?.score_service ?? 0,
    score_pricing: visit?.score_pricing ?? 0,
    score_taste: visit?.score_taste ?? 0,
  });
  const [comments, setComments] = useState(visit?.comments ?? "");

  const allScored = SCORE_FIELDS.every((f) => scores[f] >= 1);
  const canSave = !!date && allScored;
  const pending = addVisit.isPending || updateVisit.isPending;

  const save = async () => {
    if (!canSave) return;
    const payload = {
      visit_date: date,
      ...scores,
      comments: comments.trim() || null,
    };
    if (isEdit && visit) {
      await updateVisit.mutateAsync({ id: visit.id, ...payload });
    } else {
      await addVisit.mutateAsync({ restaurant_id: restaurantId, ...payload });
    }
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {isEdit
              ? t("restaurants.editVisit")
              : t("restaurants.logVisitAt", { name: restaurantName })}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label>{t("restaurants.visitDate")}</Label>
            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div className="space-y-3 rounded-[1rem] border border-white/50 bg-white/30 p-4">
            {SCORE_FIELDS.map((f) => (
              <ScoreInput
                key={f}
                label={t(FIELD_LABEL[f])}
                value={scores[f]}
                onChange={(v) => setScores((s) => ({ ...s, [f]: v }))}
              />
            ))}
          </div>

          <div className="space-y-1.5">
            <Label>{t("restaurants.comments")}</Label>
            <Textarea
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder={t("restaurants.commentsHint")}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            {t("form.cancel")}
          </Button>
          <Button onClick={save} disabled={!canSave || pending}>
            {t("form.save")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
