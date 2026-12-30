# UI_DESIGN.md — Visual Design System

## Aesthetic Direction
- **Developer-Tool Precision**: Clean, high-signal interface inspired by modern dev tools (React DevTools, VitePress, Linear, Raycast).
- **Color Palette**:
  - Primary Accent: **Cyan** (`cyan-500` / `cyan-600` in light mode, `cyan-400` in dark mode).
  - Surface & Text: **Slate & Neutral** (`slate-50` / `white` light surfaces, `slate-950` / `slate-900` dark surfaces, `slate-200`/`slate-800` 1px crisp borders).
  - Semantic Status: Emerald (verified/fixed), Amber (React warnings/tradeoffs), Rose (React/runtime errors), Sky (informational/server concepts).
- **Typography**: Clean geometric sans (`Inter`, system-ui fallback) for prose + crisp monospace (`JetBrains Mono`, `Fira Code`, ui-monospace fallback) for error messages, console output, routes, and optional code snippets.
- **No Unnecessary Hero Bloat**: Above-the-fold views prioritize interactive controls, syllabus progress, and actionable lab launchers rather than oversized marketing banners.
- **Accessibility**: Full keyboard navigation, visible focus rings (`focus-visible:ring-2 focus-visible:ring-cyan-500`), ARIA labels on interactive tabs/drawers/toggles, and high-contrast light/dark themes.
