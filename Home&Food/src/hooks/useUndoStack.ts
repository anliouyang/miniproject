import { useCallback, useRef, useState } from "react";

/** One reversible action: what it was, and how to put it back. */
export type UndoEntry = {
  /** Short description of the action being undone, for the button tooltip. */
  label: string;
  undo: () => Promise<unknown> | unknown;
};

/**
 * A stack of "put that back" actions for a page.
 *
 * Deleting and editing pantry/shopping rows is a two-finger operation on a
 * phone propped up in a kitchen, so every destructive action records its
 * inverse here. Pressing undo repeatedly keeps walking back through them.
 *
 * The stack itself lives in a ref — popping has to be exact, and a state
 * updater can be re-run by React. State only mirrors it for rendering.
 *
 * In memory only: a reload starts fresh, which is the honest behaviour, since
 * these inverses hold row snapshots that go stale.
 */
export function useUndoStack(limit = 30) {
  const stack = useRef<UndoEntry[]>([]);
  const [depth, setDepth] = useState(0);
  const [nextLabel, setNextLabel] = useState<string | undefined>();
  const [undoing, setUndoing] = useState(false);

  const sync = useCallback(() => {
    setDepth(stack.current.length);
    setNextLabel(stack.current[stack.current.length - 1]?.label);
  }, []);

  const push = useCallback(
    (entry: UndoEntry) => {
      stack.current = [...stack.current, entry].slice(-limit);
      sync();
    },
    [limit, sync],
  );

  const undo = useCallback(async () => {
    const entry = stack.current.pop();
    sync();
    if (!entry) return;
    setUndoing(true);
    try {
      await entry.undo();
    } finally {
      setUndoing(false);
    }
  }, [sync]);

  const clear = useCallback(() => {
    stack.current = [];
    sync();
  }, [sync]);

  return { push, undo, clear, undoing, canUndo: depth > 0, depth, nextLabel };
}
