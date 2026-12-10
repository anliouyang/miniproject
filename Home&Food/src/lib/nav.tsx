import { createContext, useContext, useState, type ReactNode } from "react";

export type Page = "recipes" | "pantry" | "planner" | "shopping" | "restaurants";

type NavState = {
  page: Page;
  setPage: (page: Page) => void;
  /** A recipe requested from another page (e.g. the planner) to open in detail. */
  pendingRecipeId: string | null;
  openRecipe: (id: string) => void;
  clearPendingRecipe: () => void;
};

const NavContext = createContext<NavState | null>(null);

export function NavProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<Page>("recipes");
  const [pendingRecipeId, setPendingRecipeId] = useState<string | null>(null);

  const openRecipe = (id: string) => {
    setPendingRecipeId(id);
    setPage("recipes");
  };
  const clearPendingRecipe = () => setPendingRecipeId(null);

  return (
    <NavContext.Provider
      value={{ page, setPage, pendingRecipeId, openRecipe, clearPendingRecipe }}
    >
      {children}
    </NavContext.Provider>
  );
}

export function useNav() {
  const ctx = useContext(NavContext);
  if (!ctx) throw new Error("useNav must be used within NavProvider");
  return ctx;
}
