# Specification

## Summary
**Goal:** Integrate the user’s particle simulation math into the Simulator via a swappable kernel interface, while fixing mobile visibility and improving rendering performance.

**Planned changes:**
- Refactor the Simulator to use a clear simulation-kernel interface (e.g., init/update that fills preallocated typed arrays for positions/colors), with a dedicated “user kernel” module where the user’s math can be pasted verbatim.
- Keep the current placeholder/generator available as a fallback kernel and allow switching kernels without rewriting the renderer.
- Optimize the render loop to avoid per-frame allocations and avoid re-binding geometry BufferAttributes each frame; update existing typed arrays in-place and flag attributes for update.
- Add an in-simulation, terminal-style HUD overlay (inspired by the provided reference screenshot) showing at minimum particle count and FPS, and show an attribution line when the user kernel is active.
- Fix Simulator layout for mobile: ensure the canvas is responsive, fills available viewport space with correct aspect ratio, and remains usable without controls obscuring the visualization.

**User-visible outcome:** The Simulator is visible and usable on mobile, runs more smoothly at higher particle counts, shows a HUD with particle count and FPS, and can run the user’s simulation math (with clear attribution) instead of the placeholder simulation.
