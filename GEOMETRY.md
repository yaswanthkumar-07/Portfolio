# GEOMETRY.md — Polar & Decagonal Orbit System

Source of truth: `src/orbit/geometry.ts`.

- **Regular Decagon**: `N = 10`, `STEP = 360 / 10 = 36°`
- **Polar Equation**: `x = cx + R * cos(θ)`, `y = cy + R * sin(θ)`
- **Desktop (`>= 900px`)**: `viewBox 0 0 460 760`, `cx=0`, `cy=380`, `R=290`, stroke `10`, active node at `0°` (3 o'clock).
  - Radii: Active `20`, Adjacent `15`, Rest `11.5`.
  - Strokes: Active `6.5`, Adjacent `5.75`, Rest `5`.
- **Mobile (`< 900px`)**: Bottom-peeking arc, container height `134px`, `R=200`, stroke `6`, active node at `-90°` (12 o'clock).
- **Rotation**: Unbounded signed `rotationDeg` computed via `shortestIndexDelta()` so `PING (9) → INIT (0)` rotates `-36°` instead of `+324°`.
