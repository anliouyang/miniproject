import { NavProvider, useNav } from "@/lib/nav";
import { TopBar } from "@/components/layout/TopBar";
import { AppNav } from "@/components/layout/AppNav";
import { StorageErrorBanner } from "@/components/layout/StorageErrorBanner";
import { RecipesPage } from "@/pages/RecipesPage";
import { PantryPage } from "@/pages/PantryPage";
import { PlannerPage } from "@/pages/PlannerPage";
import { ShoppingListPage } from "@/pages/ShoppingListPage";
import { RestaurantsPage } from "@/pages/RestaurantsPage";

function Shell() {
  const { page } = useNav();
  return (
    <div className="min-h-screen pb-28">
      <TopBar />
      <StorageErrorBanner />
      <main className="mx-auto w-full max-w-7xl px-5 pt-8 sm:px-8 lg:px-16">
        {page === "recipes" && <RecipesPage />}
        {page === "pantry" && <PantryPage />}
        {page === "planner" && <PlannerPage />}
        {page === "shopping" && <ShoppingListPage />}
        {page === "restaurants" && <RestaurantsPage />}
      </main>
      <AppNav />
    </div>
  );
}

export default function App() {
  return (
    <NavProvider>
      <Shell />
    </NavProvider>
  );
}
