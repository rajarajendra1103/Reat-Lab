# TESTING.md — Verification & Testing Strategy

## 1. Static & Type Verification
- `npm run typecheck` (`tsc -b --pretty false`) verifies strict TypeScript compliance (`strict: true`, `noUnusedLocals`, `noUnusedParameters`).

## 2. Unit, Schema & Component Tests (Vitest + Testing Library)
- **Data Integrity Tests**: Verify all 32 modules exist, all concept IDs and slugs are unique, cross-references (`relatedConcepts`, `simulatorId`, `relatedErrors`) resolve, at least 60 error scenarios span all 17 categories, and at least 200 quiz questions have valid answers and explanations.
- **Storage & Validation Tests**: Verify `localStorage` persistence, corrupted JSON fallback, and schema validation on progress import.
- **Decision Engine & Search Tests**: Verify deterministic technology recommendations and offline search ranking/synonyms/highlighting.
- **Simulator & UI Tests**: Verify layout navigation, Error Lab safe reproduction & fix flow, Foundation/Hook resets, and Quiz scoring.

## 3. End-to-End Browser Tests (Playwright)
- Desktop (`1280x800`) and Mobile (`Pixel 7`) projects against `vite preview`:
  - Core routes load with zero uncaught page errors or console errors.
  - Sidebar collapse, mobile menu toggle, and theme toggle persist.
  - Global search (`Ctrl+K`) navigates directly to lessons and error scenarios.
  - Interactive playgrounds update state and reset cleanly.
  - Error Lab reproduces, diagnoses, applies fix, and resets.
  - Direct URL refresh on nested routes (`/learn/1-introduction/jsx-and-tsx`, `/errors/too-many-rerenders`) works cleanly.
