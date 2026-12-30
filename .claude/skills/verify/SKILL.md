---
name: verify
description: Verify the Long March 1934-1936 Archive PWA locally with preview server and acceptance checks
---

# Verification Checklist

1. Run `bash scripts/check.sh` and confirm exit code `0`.
2. Start local preview via `npm run preview -- --port 4173 --strictPort`.
3. Open `http://localhost:4173/` at both desktop (`1280x800`) and mobile (`390x844`) viewports:
   - Confirm zero console/page errors and zero failed asset requests.
   - Verify core interactive paths: Homepage chronological stage switcher, `/mao-power` date matrix, `/first-fourth-dispute` Left/Right Column switcher & telegram table, `/map` army layer toggle & month slider, `/people` year-switched relation graph, and `/sources` parallel view.
   - Verify empty/edge state: global search with an unmatched query displays a clear empty-state message without crashing; invalid JSON import displays an informative error message.
