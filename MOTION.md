# MOTION.md — Six-Layer Motion Architecture

- **Signature Curve**: `cubic-bezier(0.22, 0.8, 0.24, 1)`
- **Timing Tokens**: Immediate `150ms` · Hover `260ms` · Reveal `520ms` · Orbit `720ms` · Section `680ms`
- **Layers**:
  - `M01 Mathematical Geometry`: GSAP-driven decagonal rotation, node scale/stroke hierarchy, continuous label counter-rotation.
  - `M02 Typography`: Variable-speed typewriter (`65–95ms` type, `30–50ms` delete, `1750ms` hold), blinking gold cursor, stable reserved height (zero CLS).
  - `M03 Spatial Transitions`: Direction-aware section arrival choreography respecting orbit rotation direction.
  - `M04 Physics`: Draggable skill constellation nodes in `08 STACK` with reset control.
  - `M05 Atmosphere`: Lightweight adaptive 2D Canvas astrolabe field, pointer-responsive gold sheen, subtle grain overlay.
  - `M06 Feedback`: Metallic gold light sweeps, boarding-pass stub tear, copy confirmations, optional Web Audio escapement ticks.
- **Safety**: Every animation cancels cleanly on unmount/interrupt, pauses when tab hidden, and honors `prefers-reduced-motion` and the manual Pause Motion control.
