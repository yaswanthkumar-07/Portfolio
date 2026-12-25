# AGENTS.md — Repository Engineering Standards

Identical authority and rules as `CLAUDE.md`.
- Maintain strict TypeScript (`noUnusedLocals`, `noUnusedParameters`, `strict: true`).
- Do not add heavy WebGL/animation libraries that duplicate GSAP or degrade Celeron N4500 performance.
- Do not hijack normal vertical scrolling or trap keyboard focus.
- Verify accuracy of every fact in `src/data/portfolio.ts` before publishing.
