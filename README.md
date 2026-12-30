# React Lab

An interactive, visual React learning laboratory designed specifically for **vibe coders**—helping you understand how React works, why components re-render, how hooks behave, how to diagnose 60+ real-world errors, and how to architect production apps without mandatory coding exercises.

## Key Capabilities

- **32-Module Complete Syllabus** across 5 progressive levels (React Foundations, React Hooks, Application Development, Advanced Architecture, Practical Vibe Coding).
- **Data-Driven Concept Lessons** (`/learn/:module/:concept`) with visual explanations, when to use / not use, mistakes, debugging guidance, collapsible optional code snippets, copyable AI prompts, and official React documentation references.
- **Interactive Foundations & Hooks Playgrounds** (`/playground` and `/playground/:id`) using real React behavior, React Flow diagrams, and Motion transitions.
- **60+ Scenario Error Laboratory** (`/errors` and `/errors/:id`) with an interactive simulated browser console, safe reproduction of infinite-loop traps, root-cause inspection, and one-click solution verification.
- **Application Development Labs**: Routing, Forms, Mock API & Race Conditions, State Management, Browser Storage, Responsive Breakpoints, and Frontend Auth Concept Demos.
- **Architecture & Performance Labs** (`/architecture`): Interactive project folder explorer, 7 application architecture blueprints, and CSR/SSR/SSG/ISR/RSC/Virtualization comparisons.
- **Rule-Based Decision & Technology Labs** (`/decisions`, `/technologies`): Requirement-driven stack recommender and side-by-side tradeoffs without AI APIs.
- **200+ Diagnostic Questions & Progress Tracking** (`/quiz`, `/bookmarks`, `/progress`, `/settings`): LocalStorage persistence with validated JSON export/import.
- **Offline Global Search** (`Ctrl+K` / `Cmd+K`): Instant search across concepts, hooks, error messages, root causes, solutions, technologies, and playgrounds.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** + **Tailwind CSS v4**
- **React Router** (client-side SPA routing)
- **React Flow (`@xyflow/react`)** (interactive node graphs & architecture diagrams)
- **Motion (`motion/react`)** (purposeful state & timeline transitions)
- **Lucide React** (developer-tool iconography)
- **Vitest** + **Testing Library** (unit & integration tests)
- **Playwright** (desktop & mobile E2E browser tests)

## Local Setup & Development

### Prerequisites
- Node.js 20+ (verified on v24.12.0)
- npm 10+ (verified on 11.6.2)

### Installation
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```
Open the local URL printed by Vite (default `http://localhost:5173`).

### Run Type Checks & Unit Tests
```bash
npm run typecheck
npm test
```

### Build for Production & Preview
```bash
npm run build
npm run preview
```

### Run Playwright Browser Tests
```bash
npm run test:e2e
```

## Static Hosting Deployment

React Lab is a 100% frontend-only SPA with zero backend, database, or secret environment variables.

### Netlify
- Build command: `npm run build`
- Publish directory: `dist`
- SPA fallback is preconfigured in `public/_redirects` (`/* /index.html 200`).

### Vercel
- Framework preset: `Vite`
- Build command: `npm run build`
- Output directory: `dist`
- SPA rewrite fallback is preconfigured in `vercel.json`.

### GitHub Pages
- Standard GitHub Pages serves static files without server-side rewrites, so refreshing a deep route like `/errors/too-many-rerenders` on a root/project path returns a 404 unless handled via a `404.html` redirect or `HashRouter` adaptation.
- If deploying to a repository subpath (`https://<user>.github.io/<repo>/`), set `base: '/<repo>/'` in `vite.config.ts` and copy `dist/index.html` to `dist/404.html` (or configure hash routing) so nested route refreshes resolve back to the SPA entrypoint.

## Folder Structure

```text
react-lab/
├── docs/              # Complete architecture, syllabus, schemas, error catalog, testing & task logs
├── public/            # Static assets, favicon.svg, Netlify _redirects
├── src/
│   ├── components/    # Reusable UI controls, console simulator, search modal, diagrams
│   ├── context/       # App theme, progress, search modal providers
│   ├── data/          # Syllabus modules, lessons, error scenarios, quizzes, technologies, architecture
│   ├── errors/        # Interactive Error Lab simulations & Error Boundary demos
│   ├── hooks/         # Custom hooks for progress, search, keyboard shortcuts, localStorage
│   ├── layouts/       # Responsive AppShell (collapsible sidebar, header, breadcrumbs, mobile nav)
│   ├── lessons/       # Lesson engine renderer components
│   ├── pages/         # Top-level route pages
│   ├── quizzes/       # Quiz engine, filtering, scoring, and explanation components
│   ├── simulations/   # Foundations, Hooks, App Dev, and Performance interactive labs
│   ├── storage/       # Validated LocalStorage persistence and JSON export/import
│   ├── styles/        # Tailwind CSS v4 entry and design tokens
│   ├── tests/         # Vitest unit/component/schema integrity tests
│   ├── types/         # Strict TypeScript interfaces for all domain models
│   └── utilities/     # Search indexing, formatting, safe helpers
├── tests/e2e/         # Playwright desktop & mobile verification suite
├── AGENTS.md          # Permanent architectural & educational rules
├── vercel.json        # Vercel SPA rewrite configuration
└── vite.config.ts     # Vite + Tailwind v4 + chunking config
```
