# PERFORMANCE.md — Adaptive Hardware Strategy

Targeted for smooth rendering even on constrained hardware (Intel Celeron N4500, 8GB RAM, Windows 11):
- Zero heavy WebGL/Three.js bundle dependency in the critical path.
- Lightweight 2D Canvas procedural atmosphere with capped DPR (`1.0` on mobile/<=2 cores, max `1.5` on desktop).
- Pauses animation loops when `document.hidden` is true or motion is paused/reduced.
- Route-level `React.lazy()` code splitting across sections 02–10.
- Self-hosted `@fontsource` webfonts with only required weights to prevent FOIT/CLS and external CDN latency.
- Reserved height on hero role typewriter prevents layout shift (CLS).
