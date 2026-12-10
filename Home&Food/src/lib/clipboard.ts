/**
 * Put text on the clipboard, reporting whether it landed.
 *
 * The async Clipboard API is the normal path, but it needs a secure context and
 * can be refused by permissions, so a hidden-textarea `execCommand` stands
 * behind it. Both are wrapped: a failed copy should tell the caller, not throw
 * mid-click.
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Blocked or unavailable — try the old way before giving up.
  }

  try {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    // Off-screen but still selectable; `display:none` would not be.
    field.style.position = "fixed";
    field.style.top = "-9999px";
    document.body.appendChild(field);
    field.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(field);
    return ok;
  } catch {
    return false;
  }
}
