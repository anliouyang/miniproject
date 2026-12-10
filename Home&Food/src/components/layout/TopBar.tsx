import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { UtensilsCrossed, Globe, Check, DatabaseBackup } from "lucide-react";
import { cn } from "@/lib/utils";
import { SUPPORTED_LANGS } from "@/lib/i18n";
import { BackupDialog } from "@/components/layout/BackupDialog";

const LANG_NAMES: Record<(typeof SUPPORTED_LANGS)[number], string> = {
  en: "English",
  it: "Italiano",
  zh: "中文",
};
const LANG_SHORT: Record<(typeof SUPPORTED_LANGS)[number], string> = {
  en: "EN",
  it: "IT",
  zh: "中文",
};

export function TopBar() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const current =
    (i18n.language.slice(0, 2) as (typeof SUPPORTED_LANGS)[number]) ?? "en";

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  return (
    <header className="glass-bar sticky top-0 z-50 flex w-full items-center justify-between border-b px-5 py-4 sm:px-8">
      <div className="flex items-center gap-2">
        <UtensilsCrossed className="h-6 w-6 text-primary" strokeWidth={1.75} />
        <span className="font-headline text-2xl font-medium tracking-tight text-primary">
          {t("app.name")}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => setBackupOpen(true)}
          aria-label={t("backup.title")}
          title={t("backup.title")}
          className="flex items-center gap-1.5 rounded-full border border-white/50 bg-white/30 px-3 py-1.5 text-sm font-semibold text-foreground backdrop-blur-md transition-colors hover:bg-white/50"
        >
          <DatabaseBackup className="h-4 w-4" />
        </button>

        {/* One language button → menu (interface + recipe display follow it) */}
        <div ref={ref} className="relative">
          <button
            onClick={() => setOpen((o) => !o)}
            aria-haspopup="menu"
            aria-expanded={open}
            aria-label={t("nav.language")}
            className="flex items-center gap-1.5 rounded-full border border-white/50 bg-white/30 px-3 py-1.5 text-sm font-semibold text-foreground backdrop-blur-md transition-colors hover:bg-white/50"
          >
            <Globe className="h-4 w-4" />
            {LANG_SHORT[current]}
          </button>
          {open && (
            <div
              role="menu"
              className="glass absolute right-0 z-50 mt-2 w-44 rounded-[1rem] p-1 shadow-lg"
            >
              {SUPPORTED_LANGS.map((lng) => (
                <button
                  key={lng}
                  role="menuitemradio"
                  aria-checked={current === lng}
                  onClick={() => {
                    i18n.changeLanguage(lng);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm hover:bg-black/5",
                    current === lng
                      ? "font-semibold text-foreground"
                      : "text-muted-foreground",
                  )}
                >
                  {LANG_NAMES[lng]}
                  {current === lng && <Check className="h-4 w-4" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <BackupDialog open={backupOpen} onOpenChange={setBackupOpen} />
    </header>
  );
}
