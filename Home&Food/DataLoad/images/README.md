# Recipe Images — Storage & Access Plan

## Folder structure

```
5_Home&Food/                   ← project root
└── DataLoad/
    ├── Recipes1.md
    ├── manifest.json          ← single source of truth, one row per recipe
    └── images/
        ├── 01-zha-jiang-mian.jpg
        ├── 02-braised-pork-belly-rice.jpg
        ├── 03-tomato-beef-stew.jpg
        ...
        └── 42-seafood-kimchi-pancake.jpg
```

## Why this shape

- **Numbered, slugged filenames** (`01-zha-jiang-mian.jpg`) mean the image
  sorts in the same order as the recipe file and is human-readable in a file
  browser — no separate lookup needed just to eyeball things.
- **`manifest.json`** is the machine-readable link between a recipe and its
  asset. Claude Code (or any script) reads this one file instead of parsing
  `Recipes1.md` or guessing filenames. Each row carries:
  - `recipe_id` — matches the `### N.` numbering in Recipes1.md
  - `slug` — stable identifier, safe for URLs/filenames
  - `title_en` — for display/debugging
  - `image_path` — relative path to the actual file
  - `alt_text_en` — accessibility text, ready to drop into `<img alt="">`
  - `status` — `"pending" | "generated" | "reviewed"`, so a batch script can
    skip images that are already done and you can track progress across a
    42-image job
- **Keeping images in their own `images/` subfolder inside `DataLoad/`**
  keeps the data-loading assets self-contained and makes it trivial to point
  a static site, app, or ingestion script at one directory for all recipe
  photography.

## Workflow with Claude Code

1. Generate each image with your tool of choice using `image_prompts.md`
   (style block + the numbered dish description).
2. Save each output using the exact filename from `manifest.json` into
   `images/`.
3. Flip that row's `status` to `"generated"` (Claude Code can do this
   automatically with a simple folder-scan script — check which filenames
   exist, update the matching manifest rows).
4. Your app/site reads `manifest.json`, joins on `recipe_id` against the
   parsed recipe data from `Recipes1.md`, and renders `image_path` +
   `alt_text_en` for each card/page.

## If you rename or add recipes later

Keep `recipe_id` stable once assigned — treat it like a primary key. If you
insert a new recipe in the middle of the list, give it the next free number
rather than renumbering everything, so old image files never go stale.

## Multi-language alt text (optional, low effort)

Since your recipes already carry EN/IT/中文, you can extend each manifest
row with `alt_text_it` and `alt_text_zh` later without touching the image
files at all — the image itself is language-agnostic, only the manifest
grows.
