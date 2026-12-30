import type { ConceptLesson } from '@/types';

export const LESSONS_LEVEL_5: ConceptLesson[] = [
  // Module 29
  {
    id: 'choosing-libraries-by-requirements',
    simulatorId: 'library-fit',
    moduleId: 'm29',
    moduleNumber: 29,
    moduleSlug: '29-technology-selection',
    slug: 'choosing-libraries-by-requirements',
    title: 'Choosing Appropriate Libraries for Requirements',
    difficulty: 'Intermediate',
    prerequisites: ['react-vite-nextjs-ecosystem', 'server-state-vs-client-state'],
    definition:
      "A library is a set of reusable tools. Choose one by naming the task you need to solve.",
    whyItExists:
      "A contact page may only need an address. A store finder needs a map people can move and zoom.",
    internalWorking:
      "Pick the features your app needs. Check what the browser or React can already do. Add a library when it solves a specific problem.",
    visualExplanation: {
      summary: 'List Real Needs -> Match Simple Rules -> Clean, Focused Tool Stack',
      steps: [
        { label: 'Public SEO vs Private App', detail: 'Public SEO favors Next.js; private dashboards/tools favor Vite + React.' },
        { label: 'Data & State', detail: 'TanStack Query for server APIs; local state/Context (or Zustand) for UI state.' },
        { label: 'Special Extras', detail: 'IndexedDB for large offline data; add charts/maps/3D only if the app truly needs them.' },
      ],
    },
    whereToUse: ["Compare tools when a feature would take time to build or maintain yourself."],
    whereNotToUse: ["Skip a new library if a tool you already have does the job."],
    practicalScenarios: [
      { title: 'Store finder', description: 'A map library can add zoom and location pins to a list of shops.' },
    ],
    commonMistakes: ['Adding two libraries that draw the same charts.', 'Picking a popular package before checking whether it works with your version of React.'],
    relatedErrors: ['peer-dependency-mismatch'],
    rootCauseExplanations: ['Extra packages can make the page larger and updates harder to manage.'],
    solutions: ['List the features you need. For each one, check whether React or the browser already supports it.'],
    bestPractices: ['Try the smallest useful example and check the package supports your React version.'],
    relatedConcepts: ['ai-prompting-context-and-review', 'real-world-architecture-case-studies'],
    aiPrompts: [
      {
        label: 'Compare options',
        prompt: 'My app needs [features]. What can I do with React and the browser? Suggest a library only where it helps and explain why.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Starter Stack Checklist',
        language: 'ts',
        code: `// Simple SPA Tool: React + Vite + React Router + Tailwind
// Data-Heavy Dashboard: + TanStack Query + Virtualization
// Public SEO Store: Next.js + TanStack Query + URL search params`,
      },
    ],
    quizQuestionIds: ['q-m29-1', 'q-m29-2'],
    officialDocs: [
      { title: 'Start a New React Project – React Docs', url: 'https://react.dev/learn/start-a-new-react-project' },
    ],
  },

  // Module 30
  {
    id: 'ai-prompting-context-and-review',
    simulatorId: 'prompt-review',
    moduleId: 'm30',
    moduleNumber: 30,
    moduleSlug: '30-ai-assisted-development',
    slug: 'ai-prompting-context-and-review',
    title: 'AI-Assisted Development: Prompting, Context, Review & Verification',
    difficulty: 'Intermediate',
    prerequisites: ['choosing-libraries-by-requirements', 'testing-pyramid-in-react'],
    definition:
      "A useful AI request explains what should change, what should stay the same and how to check the result.",
    whyItExists:
      "A cart can look correct at first and still lose its total after sorting.",
    internalWorking:
      "Describe the expected total, review the suggested change and test it with the same items in a different order.",
    visualExplanation: {
      summary: '1. Clear Rules (AGENTS.md) -> 2. One Feature at a Time -> 3. Check Common Traps -> 4. Run Tests & Build',
      steps: [
        { label: 'Set Rules Upfront', detail: 'Tell the AI your tech stack, folder structure, and non-negotiable limits.' },
        { label: 'Spot Common AI Traps', detail: 'Check list `key`s, `useEffect` cleanups, direct state edits, and secret env vars.' },
        { label: 'Always Verify', detail: 'Run `typecheck`, `test`, `build`, and click through the real browser before moving on.' },
      ],
    },
    whereToUse: ["Describe one change and how to check it before asking for help."],
    whereNotToUse: ["Keep passwords, private data and secret keys out of prompts."],
    practicalScenarios: [
      { title: '60-Second AI Code Check', description: 'Quickly scan generated code for missing keys, loops in useEffect, and VITE_ secrets.' },
    ],
    commonMistakes: [
      'Letting App.tsx grow to 1,200 lines instead of splitting pages and components early.',
      'Waiting until the very end to run npm run build and finding dozens of hidden errors.',
    ],
    relatedErrors: ['too-many-rerenders', 'missing-effect-cleanup', 'exposed-frontend-secret-env'],
    rootCauseExplanations: [
      'AI tools write fast drafts, so persistent rules and real test feedback keep quality high.',
    ],
    solutions: [
      'Keep AGENTS.md and TASKS.md updated, build in clear steps, and verify after each milestone.',
    ],
    bestPractices: [
      'Ask the AI to explain why a bug happened in plain English before changing code.',
    ],
    relatedConcepts: ['systematic-error-diagnosis', 'scalable-react-folder-structure'],
    aiPrompts: [
      {
        label: 'Clear Feature Prompt Template',
        prompt: 'Follow AGENTS.md. Build [feature] using existing types in src/types/. Handle loading, empty, and error states cleanly, and verify with npm run typecheck && npm test.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Debugging Prompt Checklist',
        language: 'bash',
        code: `1. Page/Route where it happened
2. Exact Console or Network error message
3. What happened vs what you expected
4. Ask AI to diagnose root cause before editing`,
      },
    ],
    quizQuestionIds: ['q-m30-1', 'q-m30-2'],
    officialDocs: [
      { title: 'Thinking in React – React Docs', url: 'https://react.dev/learn/thinking-in-react' },
    ],
  },

  // Module 31
  {
    id: 'real-world-architecture-case-studies',
    simulatorId: 'filter-architecture',
    moduleId: 'm31',
    moduleNumber: 31,
    moduleSlug: '31-architecture-case-studies',
    slug: 'real-world-architecture-case-studies',
    title: 'Architecture Case Studies: E-Commerce, Dashboards, Portfolios, Offline & Real-Time',
    difficulty: 'Advanced',
    prerequisites: ['choosing-libraries-by-requirements', 'csr-ssr-ssg-isr-hydration'],
    definition:
      "App architecture is how screens, data and actions fit together.",
    whyItExists:
      "Shoppers expect a shared link to open the same filtered list they were looking at.",
    internalWorking:
      "Try storing a filter in the page and then in the address. Share or refresh the page to see which choice keeps the filter.",
    visualExplanation: {
      summary: 'App Goal -> Right Rendering Mode + Right State Owner + Right Storage',
      steps: [
        { label: 'Portfolio', detail: 'Light static pages, zero heavy state libraries.' },
        { label: 'E-Commerce', detail: 'SEO pages, URL filters (`?sort=`), saved cart, server-verified prices.' },
        { label: 'Dashboard', detail: 'Vite SPA, TanStack Query cache, lazy charts, virtualized tables.' },
        { label: 'Offline / Real-Time', detail: 'IndexedDB + Service Worker / WebSockets with cleanup on leave.' },
      ],
    },
    whereToUse: ["Plan where to keep information that needs to survive a refresh or travel in a link."],
    whereNotToUse: ["A temporary menu choice usually needs no place in the address."],
    practicalScenarios: [
      { title: 'Good vs Poor E-Commerce Filters', description: 'Keeping filters in the URL (?category=shoes) lets shoppers share links and use the Back button.' },
    ],
    commonMistakes: [
      'Saving dashboard or store filters only in temporary useState so refreshing loses the search.',
      'Opening live WebSocket chat connections without closing them when switching rooms.',
    ],
    relatedErrors: ['async-race-condition-overwrite', 'unvirtualized-large-list-freeze'],
    rootCauseExplanations: [
      'Putting state in the wrong layer causes lost filters, duplicate requests, or sluggish screens.',
    ],
    solutions: [
      'Review the matching blueprint in React Lab’s Architecture Lab before building new features.',
    ],
    bestPractices: [
      'Keep architecture simple enough that every team member understands where data lives.',
    ],
    relatedConcepts: ['scalable-react-folder-structure', 'systematic-error-diagnosis'],
    aiPrompts: [
      {
        label: 'Plan App Blueprint First',
        prompt: 'Outline the folder structure, state ownership (URL vs client vs server cache), storage choice, and minimal libraries for a [type] React app.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Quick Domain Blueprint Guide',
        language: 'ts',
        code: `// Portfolio    -> Static / Minimal JS
// Dashboard    -> Vite SPA + TanStack Query + Virtualized Tables
// Offline App  -> IndexedDB + Cache API
// Real-Time    -> WebSockets with cleanup + useOptimistic`,
      },
    ],
    quizQuestionIds: ['q-m31-1', 'q-m31-2'],
    officialDocs: [
      { title: 'Managing State – React Docs', url: 'https://react.dev/learn/managing-state' },
    ],
  },

  // Module 32
  {
    id: 'systematic-error-diagnosis',
    simulatorId: 'bug-triage',
    moduleId: 'm32',
    moduleNumber: 32,
    moduleSlug: '32-error-diagnosis-challenges',
    slug: 'systematic-error-diagnosis',
    title: 'Error Diagnosis Challenges: Root Causes & Fixes',
    difficulty: 'Intermediate',
    prerequisites: ['devtools-and-debugging-workflow', 'ai-prompting-context-and-review'],
    definition:
      "A good diagnosis connects a visible problem to the part of the app that caused it.",
    whyItExists:
      "A list that never loads needs a different fix from a list that mixes up notes after sorting.",
    internalWorking:
      "Repeat the problem, check one possible cause and try one change. Repeat the original steps to see whether it worked.",
    visualExplanation: {
      summary: 'See Symptom -> Pick Error Type -> Check Console & State -> Find Root Cause -> Fix & Re-Test',
      steps: [
        { label: 'Classify First', detail: 'Is it a React crash, a network/CORS block, or a silent logic bug?' },
        { label: 'Check the Top Clues', detail: 'Look at the first Console error, Network status, and component state.' },
        { label: 'Test the Fix', detail: 'Try the original steps again and reset cleanly to make sure it stays fixed.' },
      ],
    },
    whereToUse: ["Use these steps whenever you can repeat a problem."],
    whereNotToUse: ["If the problem is hard to repeat, record the steps and exact message before changing anything."],
    practicalScenarios: [
      { title: 'Error Lab Practice', description: 'Safely trigger infinite-loop bugs, inspect the simulated console, pick the root cause, and verify the fix.' },
    ],
    commonMistakes: [
      'Covering up a symptom (like hiding a warning) instead of fixing the underlying cause.',
    ],
    relatedErrors: ['too-many-rerenders', 'maximum-update-depth-exceeded', 'stale-closure-effect', 'hydration-mismatch'],
    rootCauseExplanations: [
      'Tracing the exact step where state, keys, hooks, or network responses went wrong makes fixing fast and calm.',
    ],
    solutions: [
      'Use the Error Lab’s 2-step diagnosis flow (Identify Root Cause -> Apply Fix) and copy clean debugging prompts.',
    ],
    bestPractices: [
      'Always re-test the exact broken steps after applying any fix.',
    ],
    relatedConcepts: ['devtools-and-debugging-workflow', 'error-boundaries-and-recovery'],
    aiPrompts: [
      {
        label: 'Diagnose Before Editing',
        prompt: 'Before changing any code, explain in plain English why this error message and symptom happened, list 2 possible root causes, and propose the smallest clean fix.',
      },
    ],
    optionalCodeExamples: [
      {
        title: '5-Point React Bug Triage',
        language: 'ts',
        code: `// 1. Infinite loop? Check render-body setState or missing useEffect []
// 2. Hook crash?    Check hooks placed below early returns or in helpers
// 3. Frozen UI?     Check direct .push()/mutation instead of new copy
// 4. Scrambled row? Check key={index} -> use stable key={item.id}
// 5. API silent 500? Check if (!res.ok) and AbortController cleanup`,
      },
    ],
    quizQuestionIds: ['q-m32-1', 'q-m32-2'],
    officialDocs: [
      { title: 'React Reference Overview – React Docs', url: 'https://react.dev/reference/react' },
    ],
  },
];
