import type { ConceptLesson } from '@/types';

export const LESSONS_LEVEL_4: ConceptLesson[] = [
  // Module 20
  {
    id: 'scalable-react-folder-structure',
    simulatorId: 'folder-map',
    moduleId: 'm20',
    moduleNumber: 20,
    moduleSlug: '20-project-structure',
    slug: 'scalable-react-folder-structure',
    title: 'Scalable Project Structure & Separation of Concerns',
    difficulty: 'Intermediate',
    prerequisites: ['client-routing-and-layouts'],
    definition:
      "A folder structure is a way to group files by the job they do or the feature they belong to.",
    whyItExists:
      "You should be able to find the cart total without searching through every file in the shop.",
    internalWorking:
      "Keep cart rules near the cart. Move a button to a shared folder when several features use it.",
    visualExplanation: {
      summary: 'Pages (Screens) -> Layouts & Components (UI) -> Hooks & Context -> Services & Utils -> Types',
      steps: [
        { label: 'pages & layouts', detail: 'Top-level screens and persistent sidebars/headers.' },
        { label: 'components & hooks', detail: 'Reusable visual pieces and shared React logic.' },
        { label: 'services, utils & types', detail: 'API helpers, pure math/text tools, and TypeScript definitions.' },
      ],
    },
    whereToUse: ["Group files as the project grows so related changes stay together."],
    whereNotToUse: ["A small project can start with a few folders."],
    practicalScenarios: [
      { title: 'Interactive Folder Tree', description: 'Click every folder and file in the Architecture Lab to see exactly what belongs inside.' },
    ],
    commonMistakes: [
      'Mixing fetch() calls and formatting math directly inside button onClick handlers.',
      'Re-exporting everything through index.ts files that accidentally create circular import crashes.',
    ],
    relatedErrors: ['circular-dependency-undefined', 'module-not-found-case-sensitivity'],
    rootCauseExplanations: [
      'When two files import from each other in a loop, one file can still be empty (undefined) when the other tries to use it.',
    ],
    solutions: [
      'Keep imports flowing one way: pages -> components/hooks -> services/utils/types.',
    ],
    bestPractices: [
      'Write down your folder layout in AGENTS.md or README.md so AI assistants place new files cleanly.',
    ],
    relatedConcepts: ['react-vite-nextjs-ecosystem', 'ai-prompting-context-and-review'],
    aiPrompts: [
      {
        label: 'Split a Giant File Cleanly',
        prompt: 'Break this 600-line page file into clean TypeScript types, helper functions, a custom hook, and small reusable UI components.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Clean One-Way Folder Flow',
        language: 'ts',
        code: `// pages/DashboardPage.tsx -> imports components/StatCard.tsx
// components/StatCard.tsx -> imports utils/formatNumber.ts & types/index.ts`,
      },
    ],
    quizQuestionIds: ['q-m20-1', 'q-m20-2'],
    officialDocs: [
      { title: 'Thinking in React – React Docs', url: 'https://react.dev/learn/thinking-in-react' },
    ],
  },

  // Module 21
  {
    id: 'react-vite-nextjs-ecosystem',
    simulatorId: 'delivery-stack',
    moduleId: 'm21',
    moduleNumber: 21,
    moduleSlug: '21-react-ecosystem',
    slug: 'react-vite-nextjs-ecosystem',
    title: 'React vs Vite vs Next.js, Dependencies & Build Tools',
    difficulty: 'Intermediate',
    prerequisites: ['scalable-react-folder-structure'],
    definition:
      "React builds the screen. Vite helps run and build a project. Next.js is a React framework that also manages routes and how pages are prepared.",
    whyItExists:
      "A public article may need to be readable before the browser runs JavaScript.",
    internalWorking:
      "Compare a Vite app that builds the screen in the browser with a Next.js page prepared in advance. Try each with JavaScript blocked.",
    visualExplanation: {
      summary: 'React (UI Library) + Vite (Fast Browser App Builder) vs Next.js (Full-Stack Server + Browser Framework)',
      steps: [
        { label: 'React + Vite', detail: 'Ideal for dashboards, interactive labs, tools, and static websites.' },
        { label: 'Next.js', detail: 'Ideal for public stores, blogs, and apps needing server-side rendering and SEO.' },
        { label: 'Lockfiles Matter', detail: 'Always keep `package-lock.json` in Git so everyone installs identical versions.' },
      ],
    },
    whereToUse: ["Choose tools based on how people will open and use each page."],
    whereNotToUse: ["A simple browser app may have no need for a server that prepares pages."],
    practicalScenarios: [
      { title: 'Interactive Learning Tool', description: 'React + Vite runs 100% locally in the browser and hosts for free on static CDNs.' },
    ],
    commonMistakes: [
      'Deleting package-lock.json or mixing npm and pnpm in the same folder.',
      'Installing 5 heavy packages when 1 built-in browser or React feature already does the job.',
    ],
    relatedErrors: ['peer-dependency-mismatch', 'named-vs-default-import-mismatch', 'module-not-found-case-sensitivity'],
    rootCauseExplanations: [
      'Older packages sometimes rely on removed React internals and fail peer-dependency checks on React 19.',
    ],
    solutions: [
      'Stick to one package manager, keep your lockfile committed, and choose maintained React 19-friendly packages.',
    ],
    bestPractices: [
      'Keep your dependency list slim and intentional.',
    ],
    relatedConcepts: ['csr-ssr-ssg-isr-hydration', 'choosing-libraries-by-requirements'],
    aiPrompts: [
      {
        label: 'Compare Vite vs Next.js for My Idea',
        prompt: 'Compare whether React + Vite SPA or Next.js fits this project better based on SEO, offline support, and hosting.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Everyday Vite Commands',
        language: 'bash',
        code: `npm run dev      # Start local live server
npm run build    # Create optimized dist/ folder for hosting`,
      },
    ],
    quizQuestionIds: ['q-m21-1', 'q-m21-2'],
    officialDocs: [
      { title: 'Creating a React App – React Docs', url: 'https://react.dev/learn/creating-a-react-app' },
    ],
  },

  // Module 22
  {
    id: 'csr-ssr-ssg-isr-hydration',
    moduleId: 'm22',
    moduleNumber: 22,
    moduleSlug: '22-rendering-strategies',
    slug: 'csr-ssr-ssg-isr-hydration',
    title: 'CSR, SSR, SSG, ISR & Hydration',
    difficulty: 'Advanced',
    prerequisites: ['react-vite-nextjs-ecosystem'],
    definition:
      "A browser can build a page itself, or it can receive HTML prepared earlier. Hydration makes that starting HTML interactive.",
    whyItExists:
      "A reader may see an article before the buttons are ready to use.",
    internalWorking:
      "CSR builds in the browser. SSR builds on request. SSG prepares pages during a build. ISR refreshes saved pages later.",
    visualExplanation: {
      summary: 'CSR (Browser Builds) | SSR (Server Builds Each Visit) | SSG (Pre-Built Once) | ISR (Pre-Built + Auto Refresh)',
      steps: [
        { label: 'CSR (Client-Side)', detail: 'Zero server cost; great for apps behind a login screen.' },
        { label: 'SSR (Server-Side)', detail: 'Great SEO and always up-to-date, though needs a live server.' },
        { label: 'SSG & ISR', detail: 'Super-fast CDN HTML; ISR updates pages automatically without full rebuilds.' },
      ],
    },
    simulatorId: 'perf-csr-vs-ssr',
    whereToUse: ["Choose when to prepare a page based on how often its information changes."],
    whereNotToUse: ["A fixed help page usually needs no fresh copy for every visit."],
    practicalScenarios: [
      { title: 'Fixing a Clock Hydration Mismatch', description: 'Show a placeholder first and read new Date().toLocaleTimeString() inside useEffect so server and browser match initially.' },
    ],
    commonMistakes: [
      'Reading window.innerWidth directly in render on an SSR site (window is not defined).',
      'Rendering Math.random() or local timezone dates directly in initial SSR JSX.',
    ],
    relatedErrors: ['hydration-mismatch', 'window-is-not-defined-ssr'],
    rootCauseExplanations: [
      'Hydration expects the browser’s very first render to match the HTML sent by the server word-for-word.',
    ],
    solutions: [
      'Move browser-only checks (window, localStorage, live local clock) inside useEffect.',
    ],
    bestPractices: [
      'Choose the simplest rendering strategy each type of page actually needs.',
    ],
    relatedConcepts: ['react-server-components-streaming', 'production-builds-and-spa-hosting'],
    aiPrompts: [
      {
        label: 'Fix SSR Hydration Mismatch',
        prompt: 'Find any browser-only checks (window, localStorage, local Date, Math.random) running during initial render and move them safely into useEffect.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'SSR-Safe Browser Check',
        language: 'tsx',
        code: `const [mounted, setMounted] = useState(false);
useEffect(() => setMounted(true), []);
// Only read browser-only clock/window after \`mounted\` is true!`,
      },
    ],
    quizQuestionIds: ['q-m22-1', 'q-m22-2'],
    officialDocs: [
      { title: 'hydrateRoot – React Docs', url: 'https://react.dev/reference/react-dom/client/hydrateRoot' },
    ],
  },
  {
    id: 'react-server-components-streaming',
    moduleId: 'm22',
    moduleNumber: 22,
    moduleSlug: '22-rendering-strategies',
    slug: 'react-server-components-streaming',
    title: 'React Server Components & Streaming',
    difficulty: 'Advanced',
    prerequisites: ['csr-ssr-ssg-isr-hydration'],
    definition:
      "Server Components run outside the browser. Streaming lets ready parts of a page arrive while other parts are still loading.",
    whyItExists:
      "A shop can show product details while it waits for reviews.",
    internalWorking:
      "A server component can read the product data. A client component can handle clicks. A Suspense boundary lets the page show a placeholder for reviews.",
    visualExplanation: {
      summary: 'Server Component (Zero Browser JS + Safe Secrets) -> Plain Data -> "use client" Interactive Buttons',
      steps: [
        { label: 'Server Side', detail: 'Reads databases and formats static content with zero browser download cost.' },
        { label: 'Client Leaf ("use client")', detail: 'Small interactive buttons/forms handle `useState` and clicks.' },
        { label: 'Streaming', detail: 'Shows the header and main layout right away instead of waiting for the slowest panel.' },
      ],
    },
    simulatorId: 'perf-client-vs-server-components',
    whereToUse: ["Use a framework that supports Server Components if parts of a page should load data outside the browser."],
    whereNotToUse: ["A button that responds to clicks needs a client component."],
    practicalScenarios: [
      { title: 'Product Page + Buy Button', description: 'Product info stays on the server; only <AddToCartButton /> uses "use client".' },
    ],
    commonMistakes: [
      'Putting "use client" at the top of the root layout, turning the whole app client-side.',
      'Trying to pass an onClick={() => ...} function down from a Server Component.',
    ],
    relatedErrors: ['rsc-hooks-not-allowed', 'rsc-non-serializable-prop'],
    rootCauseExplanations: [
      'JavaScript functions cannot be turned into plain JSON text to travel from server to browser.',
    ],
    solutions: [
      'Keep "use client" on small interactive leaf components and define onClick handlers inside them.',
    ],
    bestPractices: [
      'Pass plain IDs or data from Server -> Client, and keep interactive logic inside the Client leaf.',
    ],
    relatedConcepts: ['code-splitting-lazy-and-suspense', 'xss-secrets-and-frontend-auth'],
    aiPrompts: [
      {
        label: 'Split Server & Client Cleanly',
        prompt: 'Keep data loading in the Server Component and move only the interactive buttons/state into a small "use client" component.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Small Interactive Client Leaf',
        language: 'tsx',
        code: `'use client';
import { useState } from 'react';

export function LikeButton() {
  const [likes, setLikes] = useState(0);
  return <button type="button" onClick={() => setLikes((l) => l + 1)}>Likes: {likes}</button>;
}`,
      },
    ],
    quizQuestionIds: ['q-m22-3', 'q-m22-4'],
    officialDocs: [
      { title: 'Server Components – React Docs', url: 'https://react.dev/reference/rsc/server-components' },
    ],
  },

  // Module 23
  {
    id: 'code-splitting-lazy-and-suspense',
    moduleId: 'm23',
    moduleNumber: 23,
    moduleSlug: '23-performance',
    slug: 'code-splitting-lazy-and-suspense',
    title: 'Code Splitting, Lazy Loading & Suspense',
    difficulty: 'Intermediate',
    prerequisites: ['client-routing-and-layouts'],
    definition:
      "Code splitting breaks an app into smaller files. Lazy loading waits to load some of those files until they are needed.",
    whyItExists:
      "A person reading an article may never open the chart editor.",
    internalWorking:
      "Load the editor when it opens. A Suspense boundary can show a loading message until the editor is ready.",
    visualExplanation: {
      summary: 'One Huge Download (Slow Start) vs Small Route Pieces Loaded on Demand + Suspense Loading View',
      steps: [
        { label: 'Fast First Visit', detail: 'Browser downloads only the core shell and current page.' },
        { label: 'On-Demand Load', detail: 'Visiting `/architecture` fetches that page’s file when clicked.' },
        { label: 'Suspense Wrapper', detail: 'Shows a clean "Loading..." state smoothly while fetching.' },
      ],
    },
    simulatorId: 'perf-eager-vs-lazy',
    whereToUse: ["Load a large editor or chart when someone opens it."],
    whereNotToUse: ["Keep the first screen easy to load. Splitting every tiny button can add delays."],
    practicalScenarios: [
      { title: 'Splitting Heavy Lab Pages', description: 'React Lab itself lazy-loads heavy views like Architecture Lab and Quiz Engine cleanly.' },
    ],
    commonMistakes: [
      'Putting React.lazy() inside a component body, making the loading spinner flash on every click.',
      'Forgetting <Suspense fallback={...}> around lazy routes.',
    ],
    relatedErrors: ['lazy-inside-render', 'stale-cached-chunk-deploy'],
    rootCauseExplanations: [
      'Creating React.lazy() inside render makes React think it is a brand-new component every single render.',
    ],
    solutions: [
      'Declare const HeavyPage = lazy(...) at the top of the file outside components and wrap routes in <Suspense> + <ErrorBoundary>.',
    ],
    bestPractices: [
      'Always pair <Suspense> with an <ErrorBoundary> in case a visitor’s internet drops mid-navigation.',
    ],
    relatedConcepts: ['memoization-virtualization-compiler', 'error-boundaries-and-recovery'],
    aiPrompts: [
      {
        label: 'Lazy-Load Heavy Pages',
        prompt: 'Split heavy secondary routes with top-level React.lazy() wrapped in Suspense and ErrorBoundary.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Top-Level Lazy Route with Suspense',
        language: 'tsx',
        code: `const QuizPage = lazy(() => import('./pages/QuizPage'));
// Inside App:
<Suspense fallback={<p>Loading quiz...</p>}><QuizPage /></Suspense>`,
      },
    ],
    quizQuestionIds: ['q-m23-1', 'q-m23-2'],
    officialDocs: [
      { title: 'lazy – React Docs', url: 'https://react.dev/reference/react/lazy' },
      { title: 'Suspense – React Docs', url: 'https://react.dev/reference/react/Suspense' },
    ],
  },
  {
    id: 'memoization-virtualization-compiler',
    moduleId: 'm23',
    moduleNumber: 23,
    moduleSlug: '23-performance',
    slug: 'memoization-virtualization-compiler',
    title: 'Memoization, Virtualization & React Compiler',
    difficulty: 'Advanced',
    prerequisites: ['hook-usememo-and-usecallback', 'code-splitting-lazy-and-suspense'],
    definition:
      "Memoization reuses earlier work. Virtualization displays only the part of a long list that is in view, plus a few nearby rows.",
    whyItExists:
      "A list of thousands of orders can make scrolling or typing feel slow.",
    internalWorking:
      "Compare how many rows appear and how often components render. React Compiler can automate some reuse, but large lists may still benefit from fewer rows.",
    visualExplanation: {
      summary: '5,000 HTML Rows (Slow) vs 15 Visible Window Rows (60fps Smooth) | Manual Memo vs React Compiler',
      steps: [
        { label: 'Move State Down First', detail: 'Put fast-typing inputs inside their own small component before adding `React.memo`.' },
        { label: 'Virtualization', detail: 'Draw only visible rows on huge logs and tables.' },
        { label: 'React Compiler', detail: 'Automates safe memoization when components follow React rules.' },
      ],
    },
    simulatorId: 'perf-list-vs-virtualization',
    whereToUse: ["Try showing fewer rows when scrolling a long list feels slow."],
    whereNotToUse: ["Measure first. A small, fast list usually needs no special changes."],
    practicalScenarios: [
      { title: 'Smooth 2,000-Row Activity Log', description: 'Window virtualization renders just ~14 HTML rows at a time while letting you scroll all 2,000 smoothly.' },
    ],
    commonMistakes: [
      'Drawing 5,000 rows in .map() without pagination or virtualization.',
      'Passing inline style={{ ... }} to a React.memo component, which breaks the skip check every render.',
    ],
    relatedErrors: ['unvirtualized-large-list-freeze', 'defeated-react-memo-inline-prop'],
    rootCauseExplanations: [
      'Browsers struggle to lay out thousands of complex HTML nodes at once; inline objects break React.memo equality checks.',
    ],
    solutions: [
      'Keep fast state local, paginate or virtualize huge lists, and measure real bottlenecks with React DevTools Profiler.',
    ],
    bestPractices: [
      'Measure speed first—simple clean code is usually already fast.',
    ],
    relatedConcepts: ['devtools-and-debugging-workflow', 'hook-usememo-and-usecallback'],
    aiPrompts: [
      {
        label: 'Speed Up Slow List',
        prompt: 'Explain why this 2,000-row list lags when typing and recommend moving input state down plus pagination or virtualization.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Isolating Fast Typing State',
        language: 'tsx',
        code: `// Keep fast search input state inside <SearchBox /> or colocate it
// instead of re-rendering an entire heavy dashboard from <App />!`,
      },
    ],
    quizQuestionIds: ['q-m23-3', 'q-m23-4'],
    officialDocs: [
      { title: 'memo – React Docs', url: 'https://react.dev/reference/react/memo' },
      { title: 'React Compiler – React Docs', url: 'https://react.dev/learn/react-compiler' },
    ],
  },

  // Module 24
  {
    id: 'error-boundaries-and-recovery',
    simulatorId: 'boundary-recovery',
    moduleId: 'm24',
    moduleNumber: 24,
    moduleSlug: '24-error-handling',
    slug: 'error-boundaries-and-recovery',
    title: 'Error Boundaries, Fallback UI & Recovery',
    difficulty: 'Intermediate',
    prerequisites: ['functional-vs-class-components'],
    definition:
      "An error boundary shows a backup view when a component inside it fails while rendering.",
    whyItExists:
      "If the order panel breaks, people should still be able to use the rest of the page.",
    internalWorking:
      "Break the panel and try its neighbor. Restore the missing data and start the panel again to see it recover.",
    visualExplanation: {
      summary: 'One Chart Crashes -> Error Boundary Catches -> Polite Retry Card (Header & Sidebar Stay Alive!)',
      steps: [
        { label: 'What It Catches', detail: 'Render crashes inside child components.' },
        { label: 'What Needs try/catch', detail: 'Button clicks (`onClick`), timers, and `fetch()` promises.' },
        { label: 'Easy Recovery', detail: 'Always include a "Reset / Try Again" button so users are never stuck.' },
      ],
    },
    whereToUse: ["Protect an important section that could fail while the rest of the page still works."],
    whereNotToUse: ["Handle failed requests and click errors where they occur."],
    practicalScenarios: [
      { title: 'Protected Dashboard Widgets', description: 'If one chart receives bad data, only that box shows a Retry button while the rest of the dashboard still works.' },
    ],
    commonMistakes: [
      'Thinking an Error Boundary catches errors thrown inside async onClick.',
      'Showing a dead-end error box with no Retry button.',
    ],
    relatedErrors: ['cannot-read-properties-of-undefined', 'stale-cached-chunk-deploy'],
    rootCauseExplanations: [
      'Button clicks and async API calls happen outside React’s render phase, so Error Boundaries cannot intercept them.',
    ],
    solutions: [
      'Use Error Boundaries for render crashes AND try/catch + error state for clicks and API calls.',
    ],
    bestPractices: [
      'Wrap lazy routes in <ErrorBoundary><Suspense>...</Suspense></ErrorBoundary>.',
    ],
    relatedConcepts: ['systematic-error-diagnosis', 'devtools-and-debugging-workflow'],
    aiPrompts: [
      {
        label: 'Add Safety Net Error Boundaries',
        prompt: 'Create a reusable ErrorBoundary component with a Retry button and wrap routes and heavy chart widgets.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Wrapping Routes Safely',
        language: 'tsx',
        code: `<ErrorBoundary fallbackTitle="Widget Error">
  <AnalyticsChart />
</ErrorBoundary>`,
      },
    ],
    quizQuestionIds: ['q-m24-1', 'q-m24-2'],
    officialDocs: [
      { title: 'Catching Rendering Errors with an Error Boundary – React Docs', url: 'https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary' },
    ],
  },

  // Module 25
  {
    id: 'xss-secrets-and-frontend-auth',
    moduleId: 'm25',
    moduleNumber: 25,
    moduleSlug: '25-security',
    slug: 'xss-secrets-and-frontend-auth',
    title: 'XSS, Frontend Secrets, Env Vars & Auth Concepts',
    difficulty: 'Intermediate',
    prerequisites: ['browser-storage-and-persistence'],
    definition:
      "A page can hide a button, but only a trusted server can decide whether someone may use a protected action.",
    whyItExists:
      "People can inspect files sent to their browser. Those files should never contain private keys.",
    internalWorking:
      "Change the role in the demo and compare the visible controls with the permission check. Treat user text as data to avoid running harmful scripts.",
    visualExplanation: {
      summary: 'JSX Text (Auto-Safe) vs dangerouslySetInnerHTML (Risky) | Browser UI (Public) vs Server (Real Security)',
      steps: [
        { label: 'Stay Safe from XSS', detail: 'Render `{text}` normally; sanitize with DOMPurify if you ever must display HTML.' },
        { label: 'No Browser Secrets', detail: 'Keep private API keys strictly on a backend server—never in `VITE_*`.' },
        { label: 'UI vs Security', detail: 'Hiding buttons in React is nice UX; backend APIs must enforce `403` security.' },
      ],
    },
    simulatorId: 'app-auth-concept-lab',
    whereToUse: ["Check permissions for every protected action on a trusted server."],
    whereNotToUse: ["Do not rely on a hidden button to protect information."],
    practicalScenarios: [
      { title: 'Admin Button vs Backend Check', description: 'Even if someone edits React state in DevTools to look like an admin, a real backend rejects unauthorized actions with 403 Forbidden.' },
    ],
    commonMistakes: [
      'Putting VITE_SECRET_KEY=... in .env and deploying it publicly.',
      'Rendering raw user comments using dangerouslySetInnerHTML.',
    ],
    relatedErrors: ['xss-dangerously-set-innerhtml', 'exposed-frontend-secret-env', 'frontend-only-auth-bypass'],
    rootCauseExplanations: [
      'Browser code runs on the visitor’s own computer, so nothing bundled into dist/ can ever stay secret.',
    ],
    solutions: [
      'Keep private keys and real permission checks on a backend server, and let React escape text naturally.',
    ],
    bestPractices: [
      'Before deploying, verify zero private secrets appear anywhere in src/ or dist/.',
    ],
    relatedConcepts: ['production-builds-and-spa-hosting', 'params-queries-and-route-guards'],
    aiPrompts: [
      {
        label: 'Check App for Security Leaks',
        prompt: 'Check my React project for dangerouslySetInnerHTML, unsafe href links, exposed VITE_ secrets, and client-only permission checks.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Checking Safe User Links',
        language: 'ts',
        code: `function isSafeHttpUrl(raw: string): boolean {
  try {
    const u = new URL(raw);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}`,
      },
    ],
    quizQuestionIds: ['q-m25-1', 'q-m25-2'],
    officialDocs: [
      { title: 'Env Variables and Modes – Vite Docs', url: 'https://vite.dev/guide/env-and-mode' },
    ],
  },

  // Module 26
  {
    id: 'testing-pyramid-in-react',
    simulatorId: 'test-coverage',
    moduleId: 'm26',
    moduleNumber: 26,
    moduleSlug: '26-testing',
    slug: 'testing-pyramid-in-react',
    title: 'Unit, Integration, Component & End-to-End Testing',
    difficulty: 'Intermediate',
    prerequisites: ['scalable-react-folder-structure'],
    definition:
      "A unit test checks one piece of logic. A component test checks part of a screen. A browser test follows a whole task.",
    whyItExists:
      "A correct cart total is useful, but customers still need a working Pay button.",
    internalWorking:
      "Choose a checkout problem and try different tests. A calculation test can pass even when a link is broken.",
    visualExplanation: {
      summary: 'Unit (Fast Math/Logic) -> Component (Clicks & Forms) -> Real Browser E2E (Desktop + Mobile)',
      steps: [
        { label: 'Unit Tests', detail: 'Verify search, validation, storage, and data integrity fast.' },
        { label: 'Component Tests', detail: 'Click buttons and check what a real user sees on screen.' },
        { label: 'Playwright E2E', detail: 'Opens real Chrome at desktop and phone sizes to catch console or layout bugs.' },
      ],
    },
    whereToUse: ["Choose a test that checks what a person needs to do, such as completing an order."],
    whereNotToUse: ["A full browser test is often more than you need to check one calculation."],
    practicalScenarios: [
      { title: 'How React Lab Tests Itself', description: 'Vitest verifies all 32 modules, 68 errors, and 224 quizzes; Playwright checks Desktop and Mobile Chrome!' },
    ],
    commonMistakes: [
      'Testing internal variable names instead of what the user sees on screen.',
      'Only testing on a wide desktop screen and missing mobile layout bugs.',
    ],
    relatedErrors: ['context-outside-provider', 'module-not-found-case-sensitivity'],
    rootCauseExplanations: [
      'Simulated test environments (jsdom) sometimes lack browser features like ResizeObserver unless mocked in setup.ts.',
    ],
    solutions: [
      'Test using visible text/roles (getByRole), wrap test components with needed Providers, and run Playwright on desktop + mobile.',
    ],
    bestPractices: [
      'Run npm run typecheck, npm test, and npm run build after every major change.',
    ],
    relatedConcepts: ['devtools-and-debugging-workflow', 'ai-prompting-context-and-review'],
    aiPrompts: [
      {
        label: 'Add User-Focused Tests',
        prompt: 'Write Vitest + Testing Library tests using getByRole/getByText plus a Playwright check for desktop and mobile layouts.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'User-Focused Button Test',
        language: 'tsx',
        code: `await user.click(screen.getByRole('button', { name: /save/i }));
expect(screen.getByText(/saved/i)).toBeInTheDocument();`,
      },
    ],
    quizQuestionIds: ['q-m26-1', 'q-m26-2'],
    officialDocs: [
      { title: 'Vitest Guide', url: 'https://vitest.dev/guide/' },
      { title: 'Playwright Docs', url: 'https://playwright.dev/docs/intro' },
    ],
  },

  // Module 27
  {
    id: 'devtools-and-debugging-workflow',
    simulatorId: 'inspect-update',
    moduleId: 'm27',
    moduleNumber: 27,
    moduleSlug: '27-debugging',
    slug: 'devtools-and-debugging-workflow',
    title: 'Console, Network, React DevTools, Storage & Profiler',
    difficulty: 'Intermediate',
    prerequisites: ['error-boundaries-and-recovery'],
    definition:
      "Debugging means finding where the result first differs from what you expected.",
    whyItExists:
      "A blank list could mean a request failed or a filter hid every item.",
    internalWorking:
      "Check the Network panel for the response. Then inspect the values the component received in React DevTools.",
    visualExplanation: {
      summary: 'See Symptom -> Open Matching DevTools Tab -> Read First Error -> Fix Root Cause',
      steps: [
        { label: 'Console Tab', detail: 'Always read the VERY FIRST red error at the top—later ones are often side effects.' },
        { label: 'Network Tab', detail: 'Check HTTP status (404, 500, CORS) and click Response to see what actually came back.' },
        { label: 'React DevTools & Storage', detail: 'Inspect live state/props and verify what is saved in `localStorage`.' },
      ],
    },
    whereToUse: ["Inspect the response and screen values when a page shows unexpected results."],
    whereNotToUse: ["Avoid changing several things before you know where the problem starts."],
    practicalScenarios: [
      { title: 'Catching a White Screen Crash', description: 'Console points straight to OrderList.tsx:18 with Cannot read properties of undefined.' },
    ],
    commonMistakes: [
      'Reading only the last error at the bottom instead of the first root error.',
      'Forgetting "Preserve log" when a form reload wipes out Console logs.',
    ],
    relatedErrors: ['cannot-read-properties-of-undefined', 'failed-to-fetch', 'cors-blocked-preflight'],
    rootCauseExplanations: [
      'One early error often sets off several smaller errors right behind it.',
    ],
    solutions: [
      'Follow a simple checklist: Console first error -> Network status -> React DevTools state -> Storage.',
    ],
    bestPractices: [
      'Use "Highlight updates when components render" in React DevTools to spot pages updating too often.',
    ],
    relatedConcepts: ['systematic-error-diagnosis', 'ai-prompting-context-and-review'],
    aiPrompts: [
      {
        label: 'Walk Me Through Debugging',
        prompt: 'Here is the exact symptom and Console/Network output: [...]. Walk me through finding the root cause step by step.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Quick DevTools Cheat Sheet',
        language: 'ts',
        code: `// Crash / Blank screen  -> Browser Console (top error)
// API / Missing data    -> Network Tab (Status + Response)
// Wrong UI state        -> React DevTools Components
// Lost saved settings   -> Application -> Local Storage`,
      },
    ],
    quizQuestionIds: ['q-m27-1', 'q-m27-2'],
    officialDocs: [
      { title: 'React Developer Tools – React Docs', url: 'https://react.dev/learn/react-developer-tools' },
    ],
  },

  // Module 28
  {
    id: 'production-builds-and-spa-hosting',
    simulatorId: 'deep-link',
    moduleId: 'm28',
    moduleNumber: 28,
    moduleSlug: '28-deployment',
    slug: 'production-builds-and-spa-hosting',
    title: 'Production Builds, Static Hosting & Deployment Errors',
    difficulty: 'Intermediate',
    prerequisites: ['react-vite-nextjs-ecosystem'],
    definition:
      "A production build creates the files you publish. A host serves those files when someone visits an address.",
    whyItExists:
      "An Orders link might work inside the app but show a 404 when someone refreshes the page.",
    internalWorking:
      "For a browser-routed app, the host should return the app page for valid routes. The router then chooses which screen to show.",
    visualExplanation: {
      summary: 'npm run build -> dist/ Folder -> Upload to Host + Add SPA Refresh Rule',
      steps: [
        { label: 'Build Cleanly', detail: 'Compiles TypeScript, trims unused CSS/JS, and hashes asset filenames.' },
        { label: 'Fix Refresh 404s', detail: 'Add `_redirects` or `vercel.json` so refreshing deep URLs works.' },
        { label: 'Match File Casing', detail: 'Windows ignores `./Card` vs `./card`, while Linux deploy servers fail!' },
      ],
    },
    whereToUse: ["Test direct links and refresh the page on the published site."],
    whereNotToUse: ["Avoid sending requests for missing images or data to the app page."],
    practicalScenarios: [
      { title: 'SPA Refresh Config', description: 'React Lab includes public/_redirects and vercel.json so deep links refresh cleanly.' },
    ],
    commonMistakes: [
      'Deploying without SPA rewrite rules -> 404 when refreshing /errors/too-many-rerenders.',
      'Misspelling ./Card as ./card (passes on Windows, fails on Linux CI).',
      'Hosting on a GitHub Pages subfolder (/my-app/) without setting base: "/my-app/" in vite.config.ts.',
    ],
    relatedErrors: ['route-refresh-404', 'module-not-found-case-sensitivity', 'base-path-blank-page'],
    rootCauseExplanations: [
      'Static file hosts return 404 for virtual React Router paths unless configured to rewrite them to index.html.',
    ],
    solutions: [
      'Run npm run build && npm run preview locally to test the exact production bundle before deploying.',
    ],
    bestPractices: [
      'Always run npm run typecheck && npm run build before publishing.',
    ],
    relatedConcepts: ['client-routing-and-layouts', 'xss-secrets-and-frontend-auth'],
    aiPrompts: [
      {
        label: 'Prepare App for Static Hosting',
        prompt: 'Verify Vite production build, Netlify _redirects and Vercel vercel.json SPA rules, asset paths, and confirm zero secret keys exist in dist/.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Netlify _redirects SPA Rule',
        language: 'bash',
        code: `/*  /index.html  200`,
      },
    ],
    quizQuestionIds: ['q-m28-1', 'q-m28-2'],
    officialDocs: [
      { title: 'Deploying a Static Site – Vite Docs', url: 'https://vite.dev/guide/static-deploy' },
    ],
  },
];
