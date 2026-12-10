# Old Supabase tooling

These four scripts talk to the hosted Supabase project the app used to run on.
The app no longer does — it reads `backup/data/*.json` in the browser — so
`@supabase/supabase-js` is not installed any more and **these will not run as
they stand**.

| Script | What it did |
|---|---|
| `export-supabase.mjs` | Pulled every table and photo down into `backup/`. This is what produced the data the app now runs on. |
| `import-recipes.mjs` | Pushed parsed recipes up into the project. |
| `upload-images.mjs` | Pushed photos into the `recipe-photos` bucket. |
| `assign-stock-photos.mjs` | Filled empty recipes with Unsplash placeholders (the four the local seed now serves from `public/`). |

They are kept because they document how the data was built, and because
`export-supabase.mjs` is the way back if the project is ever repopulated:

```bash
npm i --no-save @supabase/supabase-js
node scripts/supabase/export-supabase.mjs
npm run photos
```

That refreshes `backup/` and `public/recipe-photos/`, which is all the app reads.
Nothing here is needed for day-to-day use.
