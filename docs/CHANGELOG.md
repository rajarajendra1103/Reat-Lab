# CHANGELOG.md — React Lab

## Unreleased

- Rewrote the guides and usage advice for all 51 lessons in plain English. Removed Markdown emphasis from lesson text.
- Grouped mistakes, fixes, error examples and optional prompts in one panel. Added a lesson picker and direct navigation.
- Replaced the state comparison in the library selection lesson with a shop feature picker that explains six tool choices. Added the routing lab to the single-page app lesson.
- Kept desktop navigation in the viewport, reduced spacing on short displays and prevented the page behind the mobile drawer from scrolling.

- Added six interactive React demos and nine local scenario labs. All 51 lessons now have a primary playground, and the catalog has 61 labs.
- Added in-lesson lab switching, a playable rendering timeline, and a saved callback example for stale closures.
- Updated lab colors, keyboard focus, reduced-motion support and panel sizing. Lesson navigation resets the scroll position.
- Added desktop and mobile tests for lesson coverage, switching, resets, batching, portal events and error recovery.

## [1.0.0] - 2026-12-29
### Added
- Initialized React Lab SPA with React 19, TypeScript, Vite 8, Tailwind CSS v4, React Router v8, React Flow (`@xyflow/react`), Motion, Lucide React, Vitest, and Playwright.
- Built responsive developer-tool `AppShell` with collapsible desktop sidebar, mobile slide-over drawer, breadcrumbs, light/dark theme persistence, progress indicator, offline global search (`Ctrl+K`/`Cmd+K`), and 404 fallback page.
- Authored complete 32-module, 5-level syllabus with 51 concept lessons, collapsible optional code snippets, copyable AI prompts, and official `react.dev` references.
- Built 46 interactive playgrounds across Foundations (8), Hooks & React 19 APIs (20), Application Development (7), and Rendering & Performance comparisons (11).
- Built 68-scenario Interactive Error Laboratory spanning all 17 error categories with simulated browser console, safe finite loop breakers, root-cause triage, solution application, and reset.
- Built Architecture Lab (22-node interactive folder tree + 7 React Flow blueprints), Rule-Based Decision Lab (11 requirement rules), and 10 Technology Guide comparisons.
- Built 224-question Assessment & Quiz Engine across 7 question formats with LocalStorage persistence and schema-validated JSON export/import.
- Verified with `npm run typecheck`, 16 Vitest unit/schema/component tests, 4 Playwright desktop & mobile E2E tests, and production `vite build` with Netlify/Vercel SPA fallback configs.
