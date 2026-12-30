# REQUIREMENTS.md — Functional & Non-Functional Requirements

## Functional Requirements & Acceptance Criteria

### 1. Multi-Page SPA Architecture
- **Routes**: `/`, `/syllabus`, `/learn/:module/:concept`, `/playground`, `/playground/:id`, `/errors`, `/errors/:id`, `/architecture`, `/decisions`, `/technologies`, `/quiz`, `/bookmarks`, `/progress`, `/settings`, plus `*` 404 fallback.
- **Acceptance**: Direct navigation, link navigation, browser back/forward, and page refresh (with static host rewrite rules) render the matching page cleanly.

### 2. Responsive Developer-Tool Layout
- Collapsible desktop sidebar, mobile drawer/bottom navigation, application header, global search trigger (`Ctrl+K` / `Cmd+K`), light/dark theme toggle, breadcrumbs, learning progress bar, and responsive content area.
- **Acceptance**: Usable at 375px mobile width and 1280px+ desktop width with zero horizontal overflow and keyboard-accessible navigation.

### 3. Complete 32-Module Syllabus & Lesson Engine
- All 32 modules organized into 5 levels.
- Every concept includes unique ID, title, module, difficulty, prerequisites, definition, why it exists, internal working, visual explanation, interactive simulator reference, where to use / not use, practical scenarios, common mistakes, related errors/warnings, root causes, solutions, best practices, related concepts, copyable AI prompts, collapsible optional code examples, quiz check, and official doc references.
- **Acceptance**: Schema tests validate unique IDs, valid cross-references, prev/next links, and non-empty meaningful content across all 32 modules.

### 4. Interactive Playgrounds (Foundations, Hooks, App Dev, Performance)
- 8 Foundations playgrounds (Component Tree Builder, Props Data Flow, State Playground, Rendering Timeline, Lifecycle Simulator, List Keys Simulator, Conditional Rendering, Event Propagation).
- 20 Hooks & React API interactive labs covering `useState`, `useEffect`, `useRef`, `useContext`, `useReducer`, `useMemo`, `useCallback`, `useId`, `useLayoutEffect`, `useImperativeHandle`, `useTransition`, `useDeferredValue`, `useActionState`, `useOptimistic`, `useSyncExternalStore`, `useInsertionEffect`, `useDebugValue`, `useFormStatus`, `use`, and Custom Hooks.
- 7 App Development labs (Routing, Forms, API/Race Conditions/CORS, State Management, Browser Storage, Responsive Breakpoints, Auth Concept Demo).
- 11 Rendering & Performance comparison labs (CSR vs SSR, SSG vs SSR, SSG vs ISR, Client vs Server Components, SSR vs Hydration, Eager vs Lazy, Memoized vs Non-memoized, List vs Virtualization, Single Bundle vs Code Splitting, Suspense Fallback vs Resolved, Optimized vs Unnecessary Renders).
- **Acceptance**: Every simulation has interactive controls, live state/visual output, step-by-step explanation, reset button, and expected vs incorrect comparison.

### 5. Interactive Error Laboratory (60+ Scenarios)
- At least 60 scenarios across 17 categories with simulated browser console, finite safe reproduction of infinite-loop bugs, state/tree inspector, root-cause diagnosis selector, solution application, corrected behavior, reset, and copyable AI debugging prompt.
- **Acceptance**: All 60+ scenarios execute safely without crashing or hanging the browser; broken and fixed states visually differ and reset cleanly.

### 6. Architecture Lab, Technology Guide & Decision Lab
- Interactive project folder/file tree explorer with 22 standard project nodes.
- 7 interactive architecture blueprint diagrams (Portfolio, E-commerce, Analytics Dashboard, Offline-first, Real-time, Full-stack diagram, Component Library) with good vs poor comparisons.
- 10 side-by-side technology comparisons + rule-based project requirement recommender (no AI).
- **Acceptance**: Selecting requirements updates recommendations deterministically with tradeoffs and limitations.

### 7. Assessment Engine, Progress & Offline Global Search
- 200+ questions across 7 question types covering the syllabus.
- LocalStorage progress tracking (completed lessons, quiz results, errors understood, simulations completed, bookmarks, last opened lesson, theme) with validated JSON export/import and full reset.
- Offline global search across modules, concepts, hooks, error messages, root causes, solutions, technologies, and playgrounds with partial matches, synonyms, category filters, and highlighting.
