/**
 * The app-shell storage-error surface (DES-006 / REQ-104).
 *
 * Every write to the local store can fail — the ~5 MB quota is the usual
 * reason, and a large photo is the usual trigger. `LocalDb.persist()` used to
 * report that to the console only, so a cook's edit could vanish on the next
 * reload with nothing on screen (RVW-020). This module is the single place a
 * failure is recorded: the store reports here, and the app shell subscribes
 * through `useStorageError` to render a persistent banner.
 *
 * It is deliberately framework-free and importless, so `lib` stays a leaf and
 * the signal can be exercised without React.
 */

/** What went wrong. The banner maps each kind to its own message. */
export type StorageErrorKind = "write-failed" | "read-failed";

export type StorageError = {
  kind: StorageErrorKind;
  /** The underlying exception, kept for the console and for tests. */
  cause: unknown;
  /** When the failure happened, in epoch ms. */
  at: number;
};

let current: StorageError | null = null;
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) listener();
}

/** Record a failed store operation. The banner appears on the next render. */
export function reportStorageError(kind: StorageErrorKind, cause: unknown): void {
  current = { kind, cause, at: Date.now() };
  emit();
}

/**
 * Forget the failure — called when a later save succeeds. A successful write
 * persists the whole store, so once one lands nothing is still at risk.
 */
export function clearStorageError(): void {
  if (current === null) return;
  current = null;
  emit();
}

/** The current failure, or null. The reference is stable between changes. */
export function getStorageError(): StorageError | null {
  return current;
}

/** Subscribe to changes; returns the unsubscribe function. */
export function subscribeStorageError(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
