import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Star, Plus, Pencil, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { VisitForm } from "@/components/restaurants/VisitForm";
import {
  useRestaurantMutations,
  visitOverall,
  restaurantAverage,
  SCORE_FIELDS,
  type Restaurant,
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

function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-secondary">
      <Star className="h-4 w-4 fill-current" />
      <span className="font-semibold">{value.toFixed(1)}</span>
    </span>
  );
}

export function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const { t, i18n } = useTranslation();
  const { deleteRestaurant, deleteVisit } = useRestaurantMutations();
  const [logging, setLogging] = useState(false);
  const [editing, setEditing] = useState<Visit | null>(null);
  const [confirmDeleteRestaurant, setConfirmDeleteRestaurant] = useState(false);

  const avg = restaurantAverage(restaurant);
  const dateFmt = new Intl.DateTimeFormat(i18n.language, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <Card className="space-y-4 p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-headline text-2xl text-foreground">
            {restaurant.name}
          </h3>
          <p className="mt-1 flex items-center gap-3 text-sm text-muted-foreground">
            <span>
              {t("restaurants.visitCount", { count: restaurant.visits.length })}
            </span>
            {avg != null && <Stars value={avg} />}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLogging(true)}
            className="gap-1.5"
          >
            <Plus className="h-4 w-4" />
            {t("restaurants.logVisit")}
          </Button>
          <button
            onClick={() => setConfirmDeleteRestaurant(true)}
            className="rounded-full p-2 text-muted-foreground hover:text-destructive"
            aria-label={t("restaurants.deleteRestaurant")}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {restaurant.visits.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          {t("restaurants.noVisits")}
        </p>
      ) : (
        <ul className="space-y-3">
          {restaurant.visits.map((v) => (
            <li
              key={v.id}
              className="rounded-[1rem] border border-white/50 bg-white/30 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-foreground">
                  {dateFmt.format(new Date(v.visit_date + "T00:00:00"))}
                </span>
                <div className="flex items-center gap-2">
                  <Stars value={visitOverall(v)} />
                  <button
                    onClick={() => setEditing(v)}
                    className="rounded-full p-1.5 text-muted-foreground hover:text-foreground"
                    aria-label={t("form.edit")}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => deleteVisit.mutate(v.id)}
                    className="rounded-full p-1.5 text-muted-foreground hover:text-destructive"
                    aria-label={t("form.delete")}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                {SCORE_FIELDS.map((f) => (
                  <span
                    key={f}
                    className="text-xs uppercase tracking-wide text-muted-foreground"
                  >
                    {t(FIELD_LABEL[f])}{" "}
                    <span className="font-semibold text-foreground">
                      {v[f]}
                    </span>
                  </span>
                ))}
              </div>

              {v.comments && (
                <p className="mt-2 text-sm text-muted-foreground">{v.comments}</p>
              )}
            </li>
          ))}
        </ul>
      )}

      {(logging || editing) && (
        <VisitForm
          open
          onOpenChange={(o) => {
            if (!o) {
              setLogging(false);
              setEditing(null);
            }
          }}
          restaurantId={restaurant.id}
          restaurantName={restaurant.name}
          visit={editing}
        />
      )}

      <Dialog
        open={confirmDeleteRestaurant}
        onOpenChange={setConfirmDeleteRestaurant}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("restaurants.deleteRestaurant")}</DialogTitle>
            <DialogDescription>
              {t("restaurants.deleteRestaurantConfirm", {
                name: restaurant.name,
              })}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setConfirmDeleteRestaurant(false)}
            >
              {t("form.cancel")}
            </Button>
            <Button
              onClick={() => deleteRestaurant.mutate(restaurant.id)}
              className="bg-destructive text-destructive-foreground"
            >
              {t("form.delete")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
