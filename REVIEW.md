# Review instructions

Failure in this repo means a broken GitHub Pages subpath (`/long-march-1934-1936-archive/` asset 404 or blank page), fabricated or unattributed historical citations, broken data cross-links, lost local user notes/bookmarks schema compatibility, or broken PWA offline caching. Those are always Important.

- Every claim about behavior must cite a file and line number as evidence.
- If a bug is part of a repeated pattern, call out the pattern so every instance gets fixed.
- When `vite.config.ts`, `manifest.webmanifest`, `public/sw.js`, or asset paths change, verify subpath hosting still resolves every asset and precache entry.
- Skip lockfiles and anything `scripts/check.sh` / CI already verifies.
- Style and naming suggestions are a Nit. Report at most 5 Nits per review.
