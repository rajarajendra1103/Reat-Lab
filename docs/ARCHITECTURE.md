# ARCHITECTURE.md — Application Architecture

## High-Level Design
React Lab is structured as a modular, data-driven React 19 SPA powered by Vite and React Router.

### Layer Separation
1. **`src/types/`**: Pure TypeScript contracts (`Module`, `ConceptLesson`, `ErrorScenario`, `SimulationMeta`, `QuizQuestion`, `UserProgress`, `ArchitectureBlueprint`, `DecisionRule`).
2. **`src/data/`**: Normalized, locally bundled educational datasets (32 modules, concept lessons, 60+ error scenarios, 200+ quiz questions, technology comparisons, decision rules, folder tree metadata, and architecture blueprints).
3. **`src/storage/` & `src/context/`**: Schema-validated `localStorage` persistence (`rvl_progress_v1`), theme management (`rvl_theme_v1`), and React Context providers for zero-prop-drilling access to learning state.
4. **`src/layouts/`**: `AppShell` providing collapsible desktop sidebar, responsive mobile navigation drawer, sticky top header with global search bar, breadcrumbs, progress indicator, and `<Outlet />`.
5. **`src/pages/`**: Route-level containers with lazy-loaded or cleanly separated lab views and a dedicated 404 recovery page.
6. **`src/lessons/`, `src/simulations/`, `src/errors/`, `src/quizzes/`**: Domain-specific interactive engines.

## State Ownership
- **Learning Progress & Bookmarks**: Owned by `ProgressProvider` (`src/context/ProgressContext.tsx`), persisted atomically to `localStorage` via `src/storage/progressStorage.ts`.
- **Theme (Light / Dark)**: Owned by `ThemeProvider` (`src/context/ThemeContext.tsx`), synced to `document.documentElement.classList` and `localStorage`.
- **Global Search Modal**: Owned by `SearchProvider` (`src/context/SearchContext.tsx`) with `Ctrl+K` / `Cmd+K` listener.
- **Simulation State**: Ephemeral local state inside each simulator component so resetting a simulation cleanly restores initial state without side effects.

## Safe Simulation Patterns
- **Infinite Render / Effect Loops**: Simulated using bounded step counters (e.g., max 12 ticks in a controlled loop visualizer) and explicit circuit-breaker indicators so learners observe exact render depth growth without freezing React's main thread.
- **Network / API / Auth Labs**: Backed by deterministic local fixtures with configurable latency, status codes, and simulated AbortController cancellation—never making external HTTP calls.
