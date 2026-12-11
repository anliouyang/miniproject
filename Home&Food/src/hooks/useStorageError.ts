import { useSyncExternalStore } from "react";
import {
  getStorageError,
  subscribeStorageError,
  type StorageError,
} from "@/lib/local-db/storage-error";

/**
 * The current local-store failure, or null (DES-006 / REQ-104).
 *
 * Reads the app-shell error state `LocalDb.persist()` reports into, and
 * re-renders its consumer whenever that state changes — so the shell banner
 * shows up in the same interaction as the failed edit.
 */
export function useStorageError(): StorageError | null {
  return useSyncExternalStore(
    subscribeStorageError,
    getStorageError,
    getStorageError,
  );
}
