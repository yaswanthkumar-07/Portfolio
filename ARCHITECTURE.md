# ARCHITECTURE.md — YK / ORBIT

- **Stack**: React 19 + TypeScript + Vite 6 + Tailwind CSS v4 + Zustand + GSAP + self-hosted `@fontsource` webfonts.
- **Routing**: History API route synchronization in `src/stores/orbitStore.ts` paired with post-build static HTML prerendering (`scripts/prerender.mjs`) for all 17 public routes (`/` through `/projects/synapse`) plus `public/404.html`.
- **Code Splitting**: Lazy-loaded section chunks (`Specs`, `Stints`, `Jarvis`, `Builds`, `Source`, `Sprints`, `Stack`, `Certs`, `Ping`) to keep initial bundle lean.
- **State**: Single Zustand store owning active orbit index, unbounded rotation angle, project slug, Recruiter Mode, Command Palette, motion/audio preferences, and toast state.
- **Testing**: Vitest unit tests in `src/tests/orbit.test.ts`.
