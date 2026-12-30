# PROJECT.md — React Lab Overview

## Vision
**React Lab** empowers vibe coders—builders who prototype and ship React applications rapidly with AI coding assistants—to build genuine mental models of React's runtime, hooks, rendering pipeline, architecture, and failure modes without needing to grind through syntax drills.

## Target Audience
- Vibe coders who generate React code with AI tools and want to understand *why* something works, breaks, or re-renders infinitely.
- Visual learners who prefer interactive diagrams, state timelines, and live simulated consoles over wall-of-text tutorials.
- Builders making real architectural choices (Vite vs Next.js, Context vs Zustand, Fetch vs TanStack Query, LocalStorage vs IndexedDB) who need clear rule-based tradeoff guidance.

## Core Constraints
- **Frontend-only SPA**: Runs completely offline/locally in the browser after initial load.
- **No login, no database, no backend, no AI APIs**: User progress, bookmarks, and theme preferences live strictly in `localStorage` with schema-validated JSON export/import.
- **No mandatory coding exercises**: Every concept is explored visually via controls, toggles, diagrams, and interactive labs. Code snippets are strictly optional and collapsed by default.
- **Technical accuracy**: Aligned with React 19 documentation (`react.dev`), clearly distinguishing real React execution from conceptual/simulated server or network illustrations.
