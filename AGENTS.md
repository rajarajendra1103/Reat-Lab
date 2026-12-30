# AGENTS.md — React Lab Permanent Project Rules

## Project Identity
- **Name**: React Lab
- **Purpose**: An interactive visual learning website for vibe coders to understand React concepts, practical usage, mistakes, errors, debugging, and application architecture without requiring traditional coding exercises.
- **Architecture**: 100% client-side React Single Page Application (SPA) with React Router navigation across dedicated routes.

## Permanent Non-Negotiable Rules
1. **No Backend / No Database / No Login / No AI Integration**:
   - Never add a backend server, database, authentication/login flow, AI APIs, paid services, or external runtime API dependencies.
   - All learning content, mock network fixtures, simulations, and quizzes must run locally in the browser.
   - Persist only user learning preferences, bookmarks, and progress in `localStorage`.
2. **Never Combine Everything Into One Enormous Page**:
   - Use separate navigable routes via React Router (`/`, `/syllabus`, `/learn/:module/:concept`, `/playground`, `/playground/:id`, `/errors`, `/errors/:id`, `/architecture`, `/decisions`, `/technologies`, `/quiz`, `/bookmarks`, `/progress`, `/settings`).
3. **Never Create Placeholder or Nonfunctional Simulations**:
   - Every interactive simulator, hook lab, error lab scenario, architecture explorer, and comparison lab must actually work with real state transitions, controls, reset buttons, and clear explanations.
4. **Honest Technical Representation**:
   - Use actual React behavior where appropriate (e.g., real `useState`, `useEffect`, `useReducer`, `useTransition`, `useDeferredValue`, `useOptimistic`, `useSyncExternalStore`, `useId`, Error Boundaries).
   - Label simplified conceptual simulations accurately (e.g., SSR/SSG/ISR timelines, CORS/network latency fixtures, role-based access demos).
   - Never fabricate performance benchmarks; use real browser measurements (`performance.now()`, render counters) where meaningful and label illustrative timelines clearly.
5. **Safe Simulation of Destructive Cases**:
   - Safely simulate dangerous infinite rendering loops ("Too many re-renders", "Maximum update depth exceeded") using finite, deterministic step limits and guard counters—never hang or crash the learner's browser tab.
6. **Accurate Error Classification**:
   - Always distinguish **React errors**, **React warnings**, **browser/DOM errors**, **network errors**, and **logical bugs**.
7. **Zero Mandatory Coding Exercises**:
   - Never require learners to write code to progress.
   - All optional code examples must be **collapsible** and collapsed by default.
   - Include practical **Suggested AI coding instructions / debugging prompts** learners can copy for vibe coding workflows.
8. **Code Quality & Maintainability**:
   - Use modular, reusable TypeScript components and validated data schemas.
   - Verify React technical explanations against official React 19 documentation (`react.dev`).
9. **Continuous Verification**:
   - Run TypeScript checks (`npm run typecheck`), unit/component tests (`npm test`), browser E2E tests (`npm run test:e2e`), and production build (`npm run build`) after phases.
   - Update `docs/TASKS.md` and `docs/CHANGELOG.md` as milestones are completed.
