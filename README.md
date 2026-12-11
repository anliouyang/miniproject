# KitchenMate

**For the household cook: it answers one question — *« what can I cook tonight from the pantry I already have? »* — by ranking your saved recipes by how few ingredients are missing, and turning a near-miss into a shopping list.**

At 6 pm you cannot tell which of your 53 saved recipes you can actually cook from what is at home, so you open them one by one, buy duplicates, or order out. KitchenMate lists the closest dinners first (a recipe with nothing missing comes first), names the missing ingredients, and puts them on the shopping list in one tap.

---

## Run it

Requires **Node 22** and npm. The app lives in `Home&Food/`.

```bash
cd Home&Food
npm install
npm run dev          # → http://localhost:5173
```

Other commands (all from `Home&Food/`):

```bash
npm test             # the full suite (135 tests)
npm run test:coverage   # the suite + the 80% coverage gate
npm run typecheck    # TypeScript, no emit
npm run lint         # ESLint
npm run build        # production build into dist/
```

The container image (static build served by nginx, ARM64) builds with:

```bash
docker build --platform linux/arm64 -t kitchenmate ./Home&Food
```

## Live

**Not deployed yet — it runs on my laptop** (see *Run it*). There is no public address.

The image builds and was verified to serve `GET /` with HTTP 200, but it has not been put on a server. Deployment would need a host and a small nginx configuration; both are still open.

## Known limits

- **Restaurants is still in the navigation.** The screen was meant to be hidden (its code kept, not invested in) but that has not been done yet. It remains reachable from the menu.
- **No login, no accounts, no sync.** By design: everything lives in the browser's `localStorage` on one device. Opening the app on a second device shows a different (empty) kitchen, and clearing the browser's data loses everything — use **Back up** in the top bar before doing either.
- **No server.** The app is local-first; there is no backend, no API key and no network call at runtime.
- **Dead scaffolding kept in the tree.** `src/lib/supabase.ts` and `src/hooks/usePlanner.ts.save` are unused, and the `@supabase/supabase-js` dependency is still declared. Nothing imports them; they should be deleted.
- **Error messages are English only.** The interface and the recipes are in English, Italian and Chinese, but the messages shown when a backup file is refused are English in all three.
- **No accessibility target.** Keyboard reachability and contrast were never formally specified for the recommendation screen.
- **The coverage figure is scoped.** The 80% gate is measured over the pure-logic tree (`src/lib/**/*.ts`) and deliberately excludes nine non-logic modules (browser storage/clipboard adapters, i18next config, the seed loader, and the dead Supabase module). The excluded files are named in `docs/sprints/sprint-03/test-strategy.md`.
- **The container is not hardened.** It runs as root on the default nginx image, the base images are not pinned by digest, and the build context is wider than it needs to be.
- **Sixteen low-severity review findings remain open** (cosmetic and maintainability), and the empty-state wording does not yet distinguish "no recipes yet" from "nothing matches".

## Ethics and compliance

- **AI in the app — none.** There is no AI recommendation, no nutrition or allergy advice, no substitutions and no explanations beyond the missing-ingredient count; nothing in the product calls a model. (The app was *built* with an AI agent working under the GSE-One methodology, with every decision recorded in `.gse/decisions.md` and each sprint reviewed and released by a human.)
- **Personal data — none leaves the device.** Recipes, pantry and shopping list are stored only in the browser's `localStorage`. There is no analytics, no telemetry, no account, and no request to any server at runtime.
- **Licences —** the project itself has **no `LICENSE` file yet** (the repository is private). It depends on open-source packages (React, i18next, Radix UI, Tailwind CSS, lucide, TanStack Query and others), all permissively licensed; the full list is in `Home&Food/package.json`.
- **Secrets — none in the repository.** No API keys, no credentials, no server to hold them. A local `.env.local` exists on the author's machine and is gitignored; the only code that would read it is the dead Supabase module above.

---

*Built sprint by sprint with [GSE-One](https://github.com/nicolasguelfi/gensem). Current release **v0.3.0** — the sprint history lives in `docs/sprints/`.*
