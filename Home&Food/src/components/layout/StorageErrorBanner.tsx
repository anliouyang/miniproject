import { AlertTriangle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useStorageError } from "@/hooks/useStorageError";

/**
 * The app-shell banner for a failed local-store write (DES-006 / REQ-104).
 *
 * A failed write must never be console-only: the cook has to see that the edit
 * did not reach the browser's storage. The banner is persistent — it stays until
 * a later save succeeds (the store clears the state) or the page is reloaded.
 */
export function StorageErrorBanner() {
  const error = useStorageError();
  const { t } = useTranslation();
  if (!error) return null;

  return (
    <div
      role="alert"
      className="flex items-start gap-3 border-b border-destructive/30 bg-destructive/10 px-5 py-3 text-sm text-destructive sm:px-8"
    >
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.75} />
      <div className="space-y-0.5">
        <p className="font-semibold">{t("storageError.title")}</p>
        <p className="text-destructive/90">{t("storageError.body")}</p>
      </div>
    </div>
  );
}
