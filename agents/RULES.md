## Project Structure

```
src/app/         routes, the components only they use, actions.ts, globals.css
src/components/  components used by 2 or more routes
src/lib/         database, auth and shared logic, with tests beside the code
db/              schema.sql, run once by hand in Neon's SQL editor
lint/            our own lint rules
assets/          files only the server reads (font, waiver PDF)
public/          files sent to the browser
stretches/       stretch drawing brief
```

- Keep a component beside its page. Move it to `src/components/` when a second route needs it.
- Put SQL queries in `src/lib/store.ts`, not in pages or actions.
- Put server actions in `src/app/actions.ts`. Each one that reads or changes private data must call `requireUser` or `requireOfficer` itself.
- Name tests `<file>.test.ts` and keep them next to the file they test.
- In `src/app/` and `src/components/`, import across folders with `@/` (which means `src/`). In `src/lib/` files that tests load, use relative imports ending in `.ts`, because Node's test runner doesn't know `@/`.
- No comments in TypeScript, CSS or SQL. Lint rules live in `.oxlintrc.json`, `.stylelintrc.json` and `.squawk.toml`, our own in `lint/`.
- Run `npm run lint` and `npm test` before you finish. Fix every lint error. Disable comments are not allowed in the code.
- Write TypeScript: `.tsx` for files with JSX, `.ts` for the rest. Row types live in `src/lib/store.ts` and match `db/schema.sql`.
- Don't add a `features/` folder or subfolders in `src/lib/` without asking first.
