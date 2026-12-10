# KitchenMate's data

This folder **is** the app's database. It began as an export of the Supabase
project `fqdbwnajwmwznszgxhhm` — every table, and every photo in the storage
bucket — and is now what the app loads at startup. Nothing here depends on
reaching a server.

The app reads this folder directly — see below. It is not refreshed as part of
normal use, because there is no longer a hosted project in the loop; the tooling
that made it now lives in `scripts/supabase/` and needs its dependency installed
on demand (see the README there).

## What's here

| Path | What it is |
|---|---|
| `data/*.json` | One file per table, the plain rows. Easiest thing to read or script against. |
| `data/recipe_photos.local.json` | Generated. `recipe_photos.json` with the URLs repointed at `public/recipe-photos/`; this is what the app loads. |
| `data.sql` | The same rows as `INSERT`s, in an order that satisfies the foreign keys. |
| `schema.sql` | `CREATE TABLE`s, indexes and policies to rebuild the database. |
| `storage/recipe-photos/` | Every image in the storage bucket, original filenames. |
| `manifest.json` | When the export ran, and the row/file counts it saw. |

## Running the app straight off this backup

The app's default data source **is** this folder — no Postgres, no Supabase, no
network:

```bash
npm run dev
```

`src/lib/local-db/` reads `data/*.json` into the browser and answers the queries
the app makes — chained filters, embedded selects, upserts with a conflict
target, cascading deletes, and the `23505` the pantry relies on. Edits are kept
in that browser's localStorage; `kitchenmate.reset()` in the console throws them
away and reloads these rows.

Photos come from `public/recipe-photos/`, which `npm run photos` fills from
`storage/recipe-photos/` here. It also fetches the four Unsplash placeholders
described below, so that gap is closed and nothing needs the internet.

There is no switch back: the app has no database client, no API key and no
backend. If the hosted project is ever repopulated, re-export into this folder
and the app picks the new rows up on its next reset.

## Rebuilding the database from this

Into any Postgres 14+ — a local install, Docker, or a fresh Supabase project:

```bash
psql "$DATABASE_URL" -f backup/schema.sql -f backup/data.sql
```

`schema.sql` ends with a block that turns on row-level security and adds the
open read/write policies the app needs to talk to Supabase with only the anon
key. On a plain local Postgres that block skips itself — nothing to remove.

Both files are safe to re-run: the tables use `IF NOT EXISTS` and the inserts
use `ON CONFLICT DO NOTHING`.

## Verified

The restore was replayed into a throwaway Postgres and compared against the JSON:
7,176 cells across 13 tables, zero mismatches — Chinese recipe text, en-dashes,
multi-line steps and fractional quantities all intact. All 48 bucket files are
valid JPEGs.

## The gap worth knowing about

48 of the 52 rows in `recipe_photos` point at the Supabase bucket and their
files are here. The other **4 point at Unsplash**, not Supabase:

```
https://images.unsplash.com/photo-1572453800999-e8d2d1589b7c…
https://images.unsplash.com/photo-1546069901-ba9599a7e63c…
https://images.unsplash.com/photo-1473093295043-cdd812d0e601…
https://images.unsplash.com/photo-1590412200988-a436970781fa…
```

They were assigned by `scripts/assign-stock-photos.mjs` as placeholders and are
not Supabase data, so nothing in `storage/` covers them. `npm run photos` now
fetches them into `public/recipe-photos/unsplash-<row id>.jpg`, which is where
the local data source looks — so all 52 photos work offline. Re-run it after an
export if those rows ever change.

`ingredient_lines_backup_2026_08_12` is the pre-normalization snapshot of the
recipe ingredients (see the note in the project memory); it is exported too, so
that safety copy is now on this laptop rather than only in Supabase.
