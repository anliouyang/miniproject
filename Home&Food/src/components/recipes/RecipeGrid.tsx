import { RecipeCard } from "@/components/recipes/RecipeCard";
import type { Recipe } from "@/types/recipe";

type Props = {
  recipes: Recipe[];
  onSelect: (id: string) => void;
  actionLabel?: string;
  selectedIds?: Set<string>;
};

export function RecipeGrid({
  recipes,
  onSelect,
  actionLabel,
  selectedIds,
}: Props) {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          onSelect={onSelect}
          actionLabel={actionLabel}
          selected={selectedIds?.has(recipe.id)}
        />
      ))}
    </div>
  );
}
