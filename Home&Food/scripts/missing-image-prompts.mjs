// Builds a ready-to-paste prompt pack for the recipes that still have no image.
// Combines the master style block with each missing dish description.
// Run with:  node scripts/missing-image-prompts.mjs
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const ROOT = join(here, "..");
const IMG = join(ROOT, "DataLoad/images");

const md = readFileSync(join(IMG, "image_prompts.md"), "utf8");

// Master style block = first fenced code block.
const style = md.match(/```\s*\n([\s\S]*?)```/)?.[1].trim() ?? "";

// Per-recipe entries: **01 — Title** followed by description lines.
const entries = [];
const re = /^\*\*(\d{2})\s*—\s*(.+?)\*\*\s*\n([\s\S]*?)(?=^\*\*\d{2}\s*—|^##|\Z)/gm;
let m;
while ((m = re.exec(md))) {
  entries.push({
    num: Number(m[1]),
    title: m[2].trim(),
    desc: m[3]
      .replace(/^\[Main dish description\]:\s*/i, "")
      .trim()
      .replace(/\n+/g, " "),
  });
}

// Which recipe numbers already have an image file?
const have = new Set(
  readdirSync(IMG)
    .filter((f) => /\.(jpg|jpeg|png)$/i.test(f))
    .map((f) => Number(f.match(/^(\d+)/)?.[1]))
    .filter(Boolean),
);

const missing = entries.filter((e) => !have.has(e.num));

const out = [
  "# Image prompts — still to generate",
  "",
  `${missing.length} of ${entries.length} recipes have no image yet.`,
  "Already done: " + [...have].sort((a, b) => a - b).join(", "),
  "",
  "Each block below is complete — paste it straight into your image tool.",
  "Save the result into `DataLoad/images/` with a filename that **starts with the",
  "recipe number** (e.g. `02_braised_pork_belly_rice.jpg`), then run:",
  "",
  "```bash",
  "node scripts/upload-images.mjs --write",
  "```",
  "",
  "That uploads any new files and attaches them to the right recipe automatically.",
  "",
  "---",
  "",
  ...missing.map(
    (e) =>
      `## ${String(e.num).padStart(2, "0")} — ${e.title}\n\n\`\`\`\n${style} ${e.desc}\n\`\`\`\n`,
  ),
].join("\n");

const dest = join(IMG, "TODO_image_prompts.md");
writeFileSync(dest, out, "utf8");
console.log(`have images for: [${[...have].sort((a, b) => a - b).join(", ")}]`);
console.log(`missing: ${missing.length}`);
console.log(`written → ${dest}`);
