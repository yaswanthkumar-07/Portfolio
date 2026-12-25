# TESTING.md — Quality Verification

Run:
- `npm run typecheck` — Strict TypeScript verification.
- `npm test` — Vitest suite testing decagonal polar math, shortest-path wraparound (`PING ↔ INIT`), route parsing, JARVIS local intent matching, and JSON-LD generation.
- `npm run build` — Production Vite build + static HTML prerendering of 17 routes + `sitemap.xml` generation.

Manual browser QA checklist:
- Inspect desktop (1440px, 1280px, 1024px) & mobile (390px, 375px, 320px).
- Confirm zero horizontal document overflow.
- Test orbital node clicks, prev/next, wraparound, rapid clicking, `Ctrl+K`, Recruiter Mode, Boarding Pass stub tear, Card Flip, Engineering X-Ray node clicks, and browser Back/Forward.
