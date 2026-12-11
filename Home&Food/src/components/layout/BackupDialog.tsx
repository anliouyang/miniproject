import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Download, Upload, AlertTriangle, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { db } from "@/lib/db";

type Props = { open: boolean; onOpenChange: (open: boolean) => void };

/** A backup this app will read — the parse is synchronous on the main thread. */
const MAX_BACKUP_BYTES = 5 * 1024 * 1024;

/** The tables worth counting in the summary — the rest are joins and lookups. */
const HEADLINE = [
  ["recipes", "backup.countRecipes"],
  ["plan_slots", "backup.countPlanned"],
  ["pantry_items", "backup.countPantry"],
  ["shopping_list_items", "backup.countShopping"],
] as const;

/**
 * Saving and restoring the whole store as a file.
 *
 * Everything the app knows lives in one `localStorage` key, which a reset, a
 * failed read or a cleared browser profile can take out in one go. This is the
 * only way to keep a copy somewhere that survives that.
 */
export function BackupDialog({ open, onOpenChange }: Props) {
  const { t } = useTranslation();
  const fileInput = useRef<HTMLInputElement>(null);
  const errorRef = useRef<HTMLParagraphElement>(null);

  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [restoring, setRestoring] = useState(false);
  // A chosen file is held here, with what it contains, until the user confirms
  // — restoring replaces everything, so it must not happen on the file picker.
  const [pending, setPending] = useState<{
    name: string;
    text: string;
    counts: Record<string, number>;
  } | null>(null);

  const counts = db.local.counts();

  // A refusal is the message itself: announce it and put the reader in front of
  // it, rather than only painting it below the fold (RVW-133).
  useEffect(() => {
    if (error) errorRef.current?.focus();
  }, [error]);

  const handleSave = () => {
    setError(null);
    try {
      const json = db.local.snapshot();
      const stamp = new Date().toISOString().slice(0, 10);
      const blob = new Blob([json], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `kitchenmate-${stamp}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  };

  const handlePick = async (file: File | undefined) => {
    setError(null);
    setPending(null);
    if (!file) return;
    try {
      // Refuse an oversized file before reading or parsing it — the parse is
      // synchronous, so an unbounded file would hang the tab (RVW-153).
      if (file.size > MAX_BACKUP_BYTES) {
        throw new Error(
          "This file can't be used — it is too large to restore.",
        );
      }
      const text = await file.text();
      setPending({ name: file.name, text, counts: db.local.inspect(text) });
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
    // Let the same file be chosen again after an error.
    if (fileInput.current) fileInput.current.value = "";
  };

  const handleRestore = () => {
    if (!pending) return;
    setRestoring(true);
    setError(null);
    try {
      db.local.restore(pending.text);
      // Reload rather than invalidating each cache — every page is now stale.
      location.reload();
    } catch (e) {
      setRestoring(false);
      setError(e instanceof Error ? e.message : String(e));
    }
  };

  const summary = (source: Record<string, number>) =>
    HEADLINE.map(([table, key]) => `${source[table] ?? 0} ${t(key)}`).join(" · ");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{t("backup.title")}</DialogTitle>
          <DialogDescription>{t("backup.intro")}</DialogDescription>
        </DialogHeader>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-outline">
            {t("backup.inThisBrowser")}
          </p>
          <p className="text-sm text-muted-foreground">{summary(counts)}</p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <Button onClick={handleSave} className="gap-2">
            <Download className="h-4 w-4" />
            {saved ? t("backup.saved") : t("backup.save")}
          </Button>
          <Button
            variant="ghost"
            onClick={() => fileInput.current?.click()}
            className="gap-2"
          >
            <Upload className="h-4 w-4" />
            {t("backup.choose")}
          </Button>
          <input
            ref={fileInput}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => handlePick(e.target.files?.[0])}
          />
        </div>

        {pending && (
          <div className="space-y-3 rounded-[0.9rem] border border-black/10 bg-white/40 p-4">
            <div>
              <p className="text-sm font-medium text-foreground">{pending.name}</p>
              <p className="text-sm text-muted-foreground">
                {summary(pending.counts)}
              </p>
            </div>
            <div className="flex items-start gap-2 rounded-[0.75rem] bg-secondary/20 px-3 py-2 text-sm text-secondary-foreground">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{t("backup.replaceWarning")}</span>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" size="sm" onClick={() => setPending(null)}>
                {t("form.cancel")}
              </Button>
              <Button
                variant="terracotta"
                size="sm"
                onClick={handleRestore}
                disabled={restoring}
                className="gap-1.5 bg-destructive text-destructive-foreground"
              >
                {restoring && <Loader2 className="h-4 w-4 animate-spin" />}
                {t("backup.replace")}
              </Button>
            </div>
          </div>
        )}

        {error && (
          <p
            ref={errorRef}
            role="alert"
            tabIndex={-1}
            className="text-sm text-destructive outline-none"
          >
            {error}
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}
