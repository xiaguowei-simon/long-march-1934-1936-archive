# Project Rules

Run `bash scripts/check.sh` to verify changes. CI runs the exact same script on every PR.

## What you cannot see from the code

- Deployed to GitHub Pages under subpath `/long-march-1934-1936-archive/` using `VITE_BASE_PATH` and `HashRouter`; keep all public/PWA asset URLs relative (`./`) so subpath hosting never 404s.
- All historical datasets in `src/data/` and `src/maps/` must pass `npm run validate-data` with zero duplicate IDs, zero broken `sourceIds` or cross-entity links, and zero fabricated page numbers or unverified secret-telegram full texts.
- Keep `localStorage` keys (`lm_archive_*_v1`) backwards-compatible because user bookmarks, study notes, and reading progress live purely client-side with no server database.
- Do not edit `scripts/check.sh`, `.claude/hooks/`, `.claude/settings.json`, or `tests/acceptance/` to bypass a failing check.
