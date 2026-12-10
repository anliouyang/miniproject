import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  /** Raw text for the current language — seeds the input when editing. */
  value: string;
  onSave: (value: string) => void;
  className?: string;
  inputClassName?: string;
  /** Optional rendered label (e.g. translated) shown when not editing. */
  display?: ReactNode;
};

/** Double-click to edit inline. Enter or blur saves; Escape cancels. */
export function EditableLabel({
  value,
  onSave,
  className,
  inputClassName,
  display,
}: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) {
      setDraft(value);
      ref.current?.focus();
      ref.current?.select();
    }
  }, [editing, value]);

  const commit = () => {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== value) onSave(trimmed);
    setEditing(false);
  };

  if (editing) {
    return (
      <input
        ref={ref}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter") commit();
          if (e.key === "Escape") setEditing(false);
        }}
        className={cn(
          "min-w-0 rounded-md border border-white/60 bg-white/70 px-1.5 py-0.5 text-inherit outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
          inputClassName,
        )}
      />
    );
  }

  return (
    <span
      onDoubleClick={() => setEditing(true)}
      className={cn("cursor-text select-none", className)}
    >
      {display ?? value}
    </span>
  );
}
