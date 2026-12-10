import { useCallback, useState } from "react";

/** Remembers which shelves are collapsed, per board, in localStorage. */
export function useCollapsedShelves(storageKey: string) {
  const key = `cupboard.collapsed.${storageKey}`;

  const [collapsed, setCollapsed] = useState<Set<string>>(() => {
    if (typeof localStorage === "undefined") return new Set();
    try {
      const raw = localStorage.getItem(key);
      return new Set<string>(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set();
    }
  });

  const persist = (next: Set<string>) => {
    setCollapsed(next);
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(key, JSON.stringify([...next]));
    }
  };

  const toggle = useCallback(
    (id: string) => {
      setCollapsed((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        if (typeof localStorage !== "undefined") {
          localStorage.setItem(key, JSON.stringify([...next]));
        }
        return next;
      });
    },
    [key],
  );

  return { isCollapsed: (id: string) => collapsed.has(id), toggle, persist };
}
