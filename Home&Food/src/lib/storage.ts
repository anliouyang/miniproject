/**
 * Where a recipe photo goes when you add one.
 *
 * There is no bucket and no upload: the image is decoded, scaled down and kept
 * as a `data:` URL on the `recipe_photos` row itself, which means it lands in
 * the same local store as everything else and survives a reload.
 *
 * The photos that came with the backup are ordinary files under
 * `public/recipe-photos/`, referenced by path — see `local-db/seed.ts`.
 */

/** Long edge, in pixels. Camera images are far bigger than the UI ever needs. */
const MAX_EDGE = 1600;
const QUALITY = 0.82;

/** Roughly the point where one more photo would fill the localStorage quota. */
const WARN_BYTES = 1_500_000;

async function downscale(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  try {
    const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("no 2d context");
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", QUALITY);
  } finally {
    bitmap.close();
  }
}

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

/** Take a picked file and return the URL to store on the recipe. */
export async function uploadRecipePhoto(file: File): Promise<string> {
  let url: string;
  try {
    url = await downscale(file);
  } catch {
    // Not a format the browser can decode (or no canvas) — keep it verbatim
    // rather than losing the photo.
    url = await readAsDataUrl(file);
  }

  if (url.length > WARN_BYTES) {
    console.warn(
      `[storage] this photo is ~${Math.round(url.length / 1024)} KB once stored; ` +
        "a few more like it may exceed what the browser will keep.",
    );
  }
  return url;
}

/**
 * Counterpart to `uploadRecipePhoto`, kept so the recipe mutations read the
 * same either way. A stored photo lives entirely in its own URL, so dropping
 * the row is the deletion — there is nothing else to clean up, and the seeded
 * files under `public/` are backup assets that must stay put.
 */
export async function removeRecipePhoto(_url: string): Promise<void> {
  /* nothing to do */
}
