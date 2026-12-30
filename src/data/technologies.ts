import type {
  DecisionRuleRecommendation,
  ProjectRequirementOption,
  TechnologyComparison,
} from '@/types';

export const TECHNOLOGY_COMPARISONS: TechnologyComparison[] = [
  {
    id: 'react-vs-nextjs',
    title: 'React + Vite SPA vs Next.js',
    category: 'Framework & Rendering',
    summaryRule: 'Use React + Vite for authenticated apps, dashboards, and interactive tools; use Next.js when public SEO, SSR/ISR, or integrated server routes are required.',
    options: [
      {
        name: 'React + Vite SPA',
        tagline: 'Fast client-side Single Page Application',
        bestFor: ['Dashboards & internal tools', 'Interactive editors & learning apps', 'Static CDN hosting with zero server cost'],
        avoidWhen: ['Public pages rely heavily on search engine indexing of dynamic content'],
        pros: ['Sub-second HMR dev speed', 'Simple static deployment', 'Zero server runtime complexity or hydration mismatches'],
        limitations: ['Initial HTML shell is empty until JS executes', 'No built-in backend endpoints or React Server Components'],
        compatibilityNotes: 'Works seamlessly with React Router, TanStack Query, and any static CDN.',
      },
      {
        name: 'Next.js (App Router)',
        tagline: 'Full-stack React framework with SSR, SSG & RSC',
        bestFor: ['E-commerce storefronts & blogs', 'SEO-critical public marketing + dynamic pages', 'Apps wanting co-located server routes/actions'],
        avoidWhen: ['A pure offline-capable static widget or local tool with zero backend needs'],
        pros: ['Pre-rendered HTML for SEO & fast First Contentful Paint', 'React Server Components reduce client JS', 'Built-in image/font optimization'],
        limitations: ['Requires understanding Server vs Client boundaries and hydration rules', 'Needs Node/serverless hosting for SSR/ISR'],
        compatibilityNotes: 'Third-party browser libraries using `window` must live inside `"use client"` components + `useEffect`.',
      },
    ],
  },
  {
    id: 'js-vs-ts',
    title: 'JavaScript vs TypeScript',
    category: 'Language',
    summaryRule: 'Always prefer TypeScript (strict mode) for React apps beyond trivial one-off prototypes—it catches prop typos and undefined-property crashes before runtime.',
    options: [
      {
        name: 'TypeScript (.tsx)',
        tagline: 'Static types for props, state, events, and API contracts',
        bestFor: ['Multi-page React apps', 'AI-assisted vibe coding (gives AI exact contracts)', 'Team maintenance'],
        avoidWhen: ['Quick 20-line throwaway CodePen scratchpad'],
        pros: ['Catches missing props, null/undefined errors, and typo bugs immediately', 'Superior autocomplete and refactoring', 'Dramatically improves AI code generation accuracy'],
        limitations: ['Initial learning curve around generics and event types'],
        compatibilityNotes: 'Supported natively out of the box by Vite and Next.js.',
      },
      {
        name: 'JavaScript (.jsx)',
        tagline: 'Zero-compilation-type dynamic JS',
        bestFor: ['Tiny 1-file prototypes or teaching raw JS fundamentals'],
        avoidWhen: ['Anything maintained long-term or generated rapidly with AI'],
        pros: ['Zero type annotations to write'],
        limitations: ['Runtime crashes like `Cannot read properties of undefined` ship silently until clicked'],
        compatibilityNotes: 'Easy to migrate incrementally to `.tsx` later.',
      },
    ],
  },
  {
    id: 'vite-vs-framework',
    title: 'Vite Setup vs Framework-Based Setup',
    category: 'Tooling',
    summaryRule: 'Choose Vite when you want full control over a lightweight SPA; choose a framework (Next.js / React Router Framework mode) when you need SSR, loaders, and server rendering.',
    options: [
      {
        name: 'Vite + React Router (SPA)',
        tagline: 'Minimal, fast bundler + declarative client routing',
        bestFor: ['Client SPAs, PWAs, embedded widgets, static hosting'],
        avoidWhen: ['You need SSR streaming or edge server rendering out of the box'],
        pros: ['Minimal magic, clear mental model, tiny config'],
        limitations: ['You wire your own routing, data fetching, and SEO meta setup'],
        compatibilityNotes: 'Requires SPA fallback (`_redirects` / `vercel.json`) for deep URL refreshes.',
      },
      {
        name: 'Full-Stack Framework (Next.js / Remix)',
        tagline: 'Opinionated routing, data loaders, and server rendering',
        bestFor: ['Content platforms, SaaS with public landing + app, server-backed mutations'],
        avoidWhen: ['Simple static client tools where server hosting adds unnecessary ops'],
        pros: ['File/config routing + SSR/SSG + built-in API layer'],
        limitations: ['Tighter framework coupling and steeper upgrade complexity'],
        compatibilityNotes: 'Requires matching server runtime support on your host.',
      },
    ],
  },
  {
    id: 'context-zustand-rtk',
    title: 'Context vs Zustand vs Redux Toolkit',
    category: 'Client State Management',
    summaryRule: 'Use Context for slow-changing shared values (theme/auth); use Zustand for fast/complex shared client state; use Redux Toolkit for large teams needing strict action auditing.',
    options: [
      {
        name: 'React Context',
        tagline: 'Built-in dependency injection across the React tree',
        bestFor: ['Theme, locale, auth user, modal triggers, compound components'],
        avoidWhen: ['High-frequency state updates read selectively by dozens of widgets'],
        pros: ['Zero bundle cost, built into React'],
        limitations: ['Every consumer re-renders when Provider value changes'],
        compatibilityNotes: 'Combine with `useReducer` for structured local/context state.',
      },
      {
        name: 'Zustand',
        tagline: 'Minimal hook-based external store with selectors',
        bestFor: ['Medium-to-large client state (shopping cart, canvas tools, audio player)'],
        avoidWhen: ['Simple parent-child props or remote server caching'],
        pros: ['Tiny bundle (~1KB), selector subscriptions avoid extra renders, no Provider nesting'],
        limitations: ['Less opinionated structure than Redux Toolkit if team lacks conventions'],
        compatibilityNotes: 'Built on `useSyncExternalStore`; fully React 19 compatible.',
      },
      {
        name: 'Redux Toolkit (RTK)',
        tagline: 'Structured predictable store with DevTools & RTK Query',
        bestFor: ['Large enterprise apps with strict event logging, undo/middleware, and multi-team standards'],
        avoidWhen: ['Small apps or simple websites where boilerplate slows iteration'],
        pros: ['Time-travel DevTools, Immer built in, battle-tested conventions'],
        limitations: ['More setup/ceremony than Context or Zustand'],
        compatibilityNotes: 'Official modern Redux standard (`@reduxjs/toolkit`).',
      },
    ],
  },
  {
    id: 'fetch-vs-axios',
    title: 'Fetch vs Axios',
    category: 'HTTP Client',
    summaryRule: 'Use native `fetch` wrapped in a small helper for lightweight SPAs; choose `Axios` when request/response interceptors, automatic JSON errors, or upload progress events add clear value.',
    options: [
      {
        name: 'Native fetch()',
        tagline: 'Built-in browser & Node standard HTTP API',
        bestFor: ['Modern SPAs with a tiny typed helper, SSR/RSC caching integration'],
        avoidWhen: ['You need built-in upload progress tracking without XHR'],
        pros: ['0 KB bundle size, native `AbortController` support, web standard'],
        limitations: ['Does NOT throw on HTTP 404/500 unless you check `if (!res.ok)` manually'],
        compatibilityNotes: 'Universal across all modern browsers and Node 20+.',
      },
      {
        name: 'Axios',
        tagline: 'Feature-rich Promise HTTP client',
        bestFor: ['Apps needing centralized auth refresh interceptors, upload progress, or timeout defaults'],
        avoidWhen: ['Minimal bundles or Next.js Server Components relying on patched `fetch` caching'],
        pros: ['Rejects automatically on 4xx/5xx, clean interceptors, automatic JSON parsing'],
        limitations: ['Adds external dependency weight (~13KB min+gzip)'],
        compatibilityNotes: 'Supports `AbortSignal` (`signal`) cleanly.',
      },
    ],
  },
  {
    id: 'tanstack-query-vs-manual',
    title: 'TanStack Query vs Manual Server State',
    category: 'Server State',
    summaryRule: 'Prefer TanStack Query for nearly any app talking to a real API; manual `useEffect` fetching only fits tiny 1–2 call learning demos.',
    options: [
      {
        name: 'TanStack Query',
        tagline: 'Dedicated async server-state manager & cache',
        bestFor: ['Any app with multiple API endpoints, pagination, mutations, or shared cached data'],
        avoidWhen: ['100% offline/static apps with zero API fetching'],
        pros: ['Automatic caching, deduplication, background refetch, retry, and race-condition safety'],
        limitations: ['Adds learning concepts (queryKeys, staleTime, invalidation)'],
        compatibilityNotes: 'Works identically with `fetch` or `Axios`.',
      },
      {
        name: 'Manual useEffect + useState',
        tagline: 'Hand-rolled loading/error/data flags per component',
        bestFor: ['1-off tiny prototypes or learning how `AbortController` works under the hood'],
        avoidWhen: ['Real apps with caching, back-navigation persistence, or shared endpoints'],
        pros: ['Zero dependencies'],
        limitations: ['High risk of duplicate fetches, race conditions, and inconsistent error states'],
        compatibilityNotes: 'Requires manual `AbortController` cleanup in every effect.',
      },
    ],
  },
  {
    id: 'storage-comparison',
    title: 'LocalStorage vs SessionStorage vs IndexedDB',
    category: 'Browser Storage',
    summaryRule: 'Use LocalStorage for small persistent preferences (<500KB), SessionStorage for per-tab temporary drafts, and IndexedDB for large or offline datasets.',
    options: [
      {
        name: 'LocalStorage',
        tagline: 'Persistent synchronous string key-value map (~5MB)',
        bestFor: ['Theme, bookmarks, small learning progress, dismissed banners'],
        avoidWhen: ['Large datasets >1MB, binary blobs, or secrets/tokens vulnerable to XSS'],
        pros: ['Dead simple API, persists across browser restarts'],
        limitations: ['Synchronous (blocks main thread on huge JSON), ~5MB cap, strings only'],
        compatibilityNotes: 'Wrap reads/writes in `try/catch` + `JSON.parse` validation.',
      },
      {
        name: 'SessionStorage',
        tagline: 'Tab-scoped synchronous string storage (~5MB)',
        bestFor: ['Multi-step wizard drafts for one tab, temporary scroll restoration'],
        avoidWhen: ['Settings users expect preserved when reopening tomorrow'],
        pros: ['Isolated per browser tab; auto-clears on tab close'],
        limitations: ['Same ~5MB synchronous string limits as localStorage'],
        compatibilityNotes: 'Duplicating a tab copies sessionStorage in modern browsers.',
      },
      {
        name: 'IndexedDB',
        tagline: 'Asynchronous structured NoSQL browser database',
        bestFor: ['Offline-first apps, large catalogs, cached blobs/images, complex indexed queries'],
        avoidWhen: ['Storing a single dark-mode boolean'],
        pros: ['Large storage quota (hundreds of MB+), async non-blocking, supports objects/Blobs'],
        limitations: ['Verbose low-level callback API—usually wrapped with `idb` or `Dexie`'],
        compatibilityNotes: 'Supported in all modern browsers and Web Workers.',
      },
    ],
  },
  {
    id: 'css-tailwind-modules',
    title: 'Plain CSS vs CSS Modules vs Tailwind CSS',
    category: 'Styling',
    summaryRule: 'Use Tailwind CSS for fast consistent UI systems (especially with AI tools); use CSS Modules for isolated custom stylesheets without utility classes.',
    options: [
      {
        name: 'Tailwind CSS',
        tagline: 'Utility-first design tokens compiled statically',
        bestFor: ['Rapid UI development, consistent spacing/dark-mode, vibe coding'],
        avoidWhen: ['Dynamic runtime class string concatenation (`bg-${color}-500`)'],
        pros: ['No naming bikeshedding, tiny purged CSS output, great responsive & dark variants'],
        limitations: ['Longer JSX `className` attributes until components are extracted'],
        compatibilityNotes: 'Tailwind v4 integrates directly via `@tailwindcss/vite`.',
      },
      {
        name: 'CSS Modules (*.module.css)',
        tagline: 'Locally scoped CSS files with hashed class names',
        bestFor: ['Custom animations, complex CSS grids, teams preferring classic CSS syntax'],
        avoidWhen: ['Rapidly tweaking spacing tokens inline without switching files'],
        pros: ['Zero global class leakage, full standard CSS power'],
        limitations: ['Extra `.module.css` file per component; manual dark mode wiring'],
        compatibilityNotes: 'Built into Vite and Next.js out of the box.',
      },
      {
        name: 'Plain Global CSS',
        tagline: 'Standard `.css` stylesheets applied document-wide',
        bestFor: ['Global resets, typography, and `:root` CSS variables'],
        avoidWhen: ['Per-component styling in multi-page apps'],
        pros: ['Zero tooling abstraction'],
        limitations: ['Easy accidental class collisions across pages'],
        compatibilityNotes: 'Keep global rules strictly in `src/styles/index.css`.',
      },
    ],
  },
  {
    id: 'shadcn-vs-mui',
    title: 'shadcn/ui vs Material UI (MUI)',
    category: 'Component Libraries',
    summaryRule: 'Choose shadcn/ui when you want full ownership of Tailwind-styled accessible primitives in your repo; choose MUI when you want batteries-included enterprise widgets fast.',
    options: [
      {
        name: 'shadcn/ui (Radix + Tailwind)',
        tagline: 'Copy-into-repo accessible primitives styled with Tailwind',
        bestFor: ['Custom modern developer/SaaS interfaces, full design ownership'],
        avoidWhen: ['You want zero-config Material Design complex data grids out of the box'],
        pros: ['You own every line in `src/components/ui`, accessible Radix behavior, Tailwind native'],
        limitations: ['Updates are pulled manually into your files rather than `npm update`'],
        compatibilityNotes: 'Pairs naturally with Tailwind CSS and Lucide icons.',
      },
      {
        name: 'Material UI (MUI)',
        tagline: 'Comprehensive pre-built Material Design library',
        bestFor: ['Internal enterprise admin apps, teams wanting pre-built DatePickers/DataGrids fast'],
        avoidWhen: ['Small lightweight marketing sites or strict Tailwind-only design systems'],
        pros: ['Huge widget catalog, consistent accessibility, strong enterprise track record'],
        limitations: ['Heavier bundle size and Emotion/CSS-in-JS runtime styling nuances'],
        compatibilityNotes: 'Ensure React 19 compatible MUI v6+ versions when installing.',
      },
    ],
  },
  {
    id: 'motion-vs-gsap',
    title: 'Motion (Framer Motion) vs GSAP',
    category: 'Animation',
    summaryRule: 'Choose Motion for declarative React state/layout/exit animations (`AnimatePresence`); choose GSAP for intricate timeline choreography, SVG morphing, or scroll-scrubbed storytelling.',
    options: [
      {
        name: 'Motion (motion/react)',
        tagline: 'Declarative React animation & layout transitions',
        bestFor: ['Component mount/exit (`AnimatePresence`), layout shifts, spring micro-interactions'],
        avoidWhen: ['Heavy frame-by-frame scroll-jacking sequences with 40 timeline tracks'],
        pros: ['Feels completely native to React props (`initial`, `animate`, `exit`)', 'Automatic layout animations'],
        limitations: ['Extra bundle KB if used just for simple CSS hover transitions'],
        compatibilityNotes: 'Import from `"motion/react"` in modern Motion v12+.',
      },
      {
        name: 'GSAP',
        tagline: 'Imperative high-precision animation timeline engine',
        bestFor: ['Complex multi-stage timelines, ScrollTrigger storytelling, canvas/SVG choreography'],
        avoidWhen: ['Simple modal fade/slide transitions in standard React UIs'],
        pros: ['Unmatched timeline precision and performance across DOM/SVG/Canvas'],
        limitations: ['Imperative—must clean up cleanly via `useGSAP()` / `gsap.context()` in React'],
        compatibilityNotes: 'Use `@gsap/react` (`useGSAP`) to avoid StrictMode cleanup leaks.',
      },
    ],
  },
];

export const PROJECT_REQUIREMENTS: ProjectRequirementOption[] = [
  { id: 'static-website', label: 'Static website', description: 'Content, portfolio, docs, or landing pages with mostly static data.' },
  { id: 'dashboard', label: 'Dashboard', description: 'Authenticated data tables, filters, charts, and multi-panel workspace.' },
  { id: 'ecommerce', label: 'E-commerce', description: 'Catalog, filters, cart persistence, product SEO, and checkout flow.' },
  { id: 'offline-support', label: 'Offline support', description: 'Needs to read/write data cleanly when internet disconnects.' },
  { id: 'realtime', label: 'Real-time requirements', description: 'Live updates, chat, notifications, or collaborative status.' },
  { id: 'complex-forms', label: 'Complex forms', description: 'Multi-step inputs, conditional fields, schema validation.' },
  { id: 'shared-state', label: 'Shared application state', description: 'Multiple unrelated panels read/update shared client state.' },
  { id: 'seo', label: 'SEO requirements', description: 'Search engines must index dynamic pages cleanly without blank shells.' },
  { id: 'maps', label: 'Maps', description: 'Interactive geographic pins, polygons, or routing layers.' },
  { id: 'charts', label: 'Charts', description: 'Time-series, bar/pie analytics, or custom visual metrics.' },
  { id: 'three-d', label: '3D interface', description: 'Interactive 3D models, scenes, or WebGL visualization.' },
];

export function evaluateProjectRequirements(selectedIds: string[]): DecisionRuleRecommendation[] {
  const has = (id: string) => selectedIds.includes(id);
  const recs: DecisionRuleRecommendation[] = [];

  // 1. Framework & Rendering Rule
  if (has('seo') || has('ecommerce')) {
    recs.push({
      area: 'Framework & Rendering',
      recommended: 'Next.js (App Router with SSR / SSG / ISR)',
      whySuitable: 'Delivers pre-rendered HTML for search engines and fast product/content first paint.',
      whenUnnecessary: 'If the app sits behind login with zero public SEO pages, Vite SPA is simpler.',
      alternatives: ['React Router Framework Mode', 'Astro (for mostly static content + React islands)'],
      pitfalls: ['Do not read `window` or `localStorage` during initial SSR render (causes hydration mismatches).'],
    });
  } else {
    recs.push({
      area: 'Framework & Rendering',
      recommended: 'React 19 + Vite + React Router (SPA)',
      whySuitable: 'Fastest dev loop, zero server infrastructure, and clean static CDN hosting.',
      whenUnnecessary: 'If public organic search indexing of dynamic pages becomes mandatory.',
      alternatives: ['Next.js', 'Astro'],
      pitfalls: ['Remember SPA rewrite fallbacks (`_redirects` / `vercel.json`) so refreshing deep URLs never 404s.'],
    });
  }

  // 2. State & Data Rule
  if (has('dashboard') || has('ecommerce') || has('realtime')) {
    recs.push({
      area: 'Server State & Data Fetching',
      recommended: 'TanStack Query + Native fetch wrapper',
      whySuitable: 'Handles caching, request deduplication, retries, background refresh, and race-condition cancellation automatically.',
      whenUnnecessary: '100% local/static sites with no remote API calls.',
      alternatives: ['SWR', 'Manual fetch + AbortController'],
      pitfalls: ['Do not mirror TanStack Query data into redundant local `useState`.'],
    });
  }

  if (has('shared-state') || has('ecommerce') || has('realtime')) {
    recs.push({
      area: 'Shared Client State',
      recommended: 'Zustand (or React Context for low-frequency settings)',
      whySuitable: 'Selector-based subscriptions prevent unrelated panels from re-rendering while keeping boilerplate minimal.',
      whenUnnecessary: 'Purely static websites or state used by only 1–2 parent/child components.',
      alternatives: ['React Context + useReducer', 'Redux Toolkit (large enterprise teams)'],
      pitfalls: ['Do not store server API data inside Zustand when TanStack Query owns server caching.'],
    });
  } else if (has('static-website')) {
    recs.push({
      area: 'Shared Client State',
      recommended: 'Local useState + Minimal React Context',
      whySuitable: 'Zero external state dependencies keeps bundle size tiny and mental model simple.',
      whenUnnecessary: 'When many decoupled panels update high-frequency shared client state.',
      alternatives: ['Zustand'],
      pitfalls: ['Avoid installing Redux Toolkit for simple menus and theme toggles.'],
    });
  }

  // 3. Storage & Offline Rule
  if (has('offline-support')) {
    recs.push({
      area: 'Offline Storage & Sync',
      recommended: 'IndexedDB (via idb / Dexie) + Cache API (Service Worker)',
      whySuitable: 'Supports structured offline datasets well beyond localStorage’s 5MB synchronous limit.',
      whenUnnecessary: 'Small UI settings like dark mode or bookmarks (use `localStorage`).',
      alternatives: ['LocalStorage (only for <500KB preferences)'],
      pitfalls: ['Never dump megabytes of offline data into `localStorage` (`QuotaExceededError`).'],
    });
  }

  // 4. Forms Rule
  if (has('complex-forms')) {
    recs.push({
      area: 'Forms & Validation',
      recommended: 'React Hook Form + Zod schema validation',
      whySuitable: 'Minimizes per-keystroke re-renders in large multi-field forms and shares crisp TypeScript validation rules.',
      whenUnnecessary: 'Simple 1–3 field forms (use controlled `useState` or React 19 `FormData` + `useActionState`).',
      alternatives: ['Native FormData + useActionState', 'TanStack Form'],
      pitfalls: ['In multi-step wizards, keep form state lifted above individual steps so going Back never wipes inputs.'],
    });
  }

  // 5. Real-time Rule
  if (has('realtime')) {
    recs.push({
      area: 'Real-Time Sync',
      recommended: 'WebSocket / SSE Client + React `useOptimistic` + Effect Cleanup',
      whySuitable: 'Streams live updates with instant optimistic UI feedback and automatic cleanup on unmount/room switch.',
      whenUnnecessary: 'Data that only updates occasionally on user navigation (polling or TanStack Query `refetchOnWindowFocus` suffices).',
      alternatives: ['Server-Sent Events (one-way live streams)', 'TanStack Query interval polling'],
      pitfalls: ['Always close subscriptions in `useEffect` cleanup to prevent duplicate listeners and memory leaks.'],
    });
  }

  // 6. Specialized Media/Data Rules
  if (has('charts')) {
    recs.push({
      area: 'Data Visualization / Charts',
      recommended: 'Recharts (React-native) or ECharts (high-density datasets)',
      whySuitable: 'Composable React SVG charts for dashboards, or canvas-backed ECharts when plotting thousands of points.',
      whenUnnecessary: 'Simple 2–3 KPI progress bars (plain Tailwind CSS bars are lighter and faster).',
      alternatives: ['Visx', 'Chart.js'],
      pitfalls: ['Lazy-load heavy chart routes with `React.lazy` + `<Suspense>` so initial page load stays fast.'],
    });
  }

  if (has('maps')) {
    recs.push({
      area: 'Interactive Maps',
      recommended: 'Leaflet (`react-leaflet`) or MapLibre GL (`react-map-gl`)',
      whySuitable: 'Leaflet is simple & free for marker maps; MapLibre handles smooth WebGL vector tiles and thousands of points.',
      whenUnnecessary: 'Static location cards (an embedded image or address link avoids heavy map bundles).',
      alternatives: ['Mapbox GL (paid tier at scale)'],
      pitfalls: ['In SSR frameworks, import map components dynamically on the client because map engines require `window`.'],
    });
  }

  if (has('three-d')) {
    recs.push({
      area: '3D Interface',
      recommended: 'Three.js + React Three Fiber (`@react-three/fiber`)',
      whySuitable: 'Declarative React scene graph over Three.js with clean component lifecycle cleanup.',
      whenUnnecessary: '2D diagrams or UI micro-animations (use React Flow, SVG, or Motion instead).',
      alternatives: ['Spline (quick embedded 3D scenes)', 'Raw Three.js inside useEffect + useRef'],
      pitfalls: ['Always dispose geometries/textures on unmount and lazy-load the 3D bundle behind `<Suspense>`.'],
    });
  }

  // Always include styling & testing baseline
  recs.push({
    area: 'Styling & Quality Baseline',
    recommended: 'TypeScript + Tailwind CSS + Vitest + Playwright',
    whySuitable: 'Prevents prop/undefined crashes early, speeds up responsive UI styling, and catches route/layout regressions.',
    whenUnnecessary: 'Throwaway 10-minute code experiments.',
    alternatives: ['CSS Modules + shadcn/ui'],
    pitfalls: ['Never interpolate partial Tailwind class strings dynamically (`bg-${color}-500`).'],
  });

  return recs;
}
