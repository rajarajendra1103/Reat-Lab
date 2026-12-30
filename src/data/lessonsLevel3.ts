import type { ConceptLesson } from '@/types';

export const LESSONS_LEVEL_3: ConceptLesson[] = [
  // Module 14
  {
    id: 'client-routing-and-layouts',
    moduleId: 'm14',
    moduleNumber: 14,
    moduleSlug: '14-routing',
    slug: 'client-routing-and-layouts',
    title: 'Client Routing, Nested Routes & Layouts',
    difficulty: 'Intermediate',
    prerequisites: ['spa-and-declarative-ui'],
    definition:
      "A route connects a web address to a screen. A layout keeps shared parts such as the sidebar in place.",
    whyItExists:
      "Moving from Orders to Settings should change the main view without rebuilding the whole page.",
    internalWorking:
      "The router matches the address. A shared layout displays the matching child screen in a space called an outlet.",
    visualExplanation: {
      summary: 'Browser Address -> React Router -> Shared Layout Frame (<Outlet />) -> Active Page',
      steps: [
        { label: 'Normal Page Route', detail: '`/settings` opens `SettingsPage` instantly.' },
        { label: 'Shared Frame + <Outlet />', detail: 'The sidebar stays steady while `<Outlet />` swaps the middle area.' },
        { label: '404 Catch-All (`*`)', detail: 'Unknown URLs show a friendly "Page Not Found" helper instead of a blank screen.' },
      ],
    },
    simulatorId: 'app-routing-lab',
    whereToUse: ["Use routes for screens that people should be able to bookmark."],
    whereNotToUse: ["A short-lived tooltip usually does not need its own address."],
    practicalScenarios: [
      { title: 'Persistent App Sidebar', description: 'Switching between Dashboard, Errors, and Quiz keeps the sidebar smoothly in place via <Outlet />.' },
    ],
    commonMistakes: [
      'Forgetting <Outlet /> inside a parent layout so nested pages stay invisible!',
      'Writing to="settings" without a leading / when you meant to="/settings".',
    ],
    relatedErrors: ['nested-route-missing-outlet', 'route-refresh-404', 'relative-vs-absolute-link'],
    rootCauseExplanations: [
      'Without <Outlet />, React Router has no placeholder slot to display matched child pages.',
    ],
    solutions: [
      'Put <Outlet /> inside your layout’s main area, start top-level links with /, and add a page for unknown addresses.',
    ],
    bestPractices: [
      'Keep your list of routes neat and easy to read in one place (src/App.tsx).',
    ],
    relatedConcepts: ['params-queries-and-route-guards', 'production-builds-and-spa-hosting'],
    aiPrompts: [
      {
        label: 'Set Up Clean Nested Routes',
        prompt: 'Set up React Router nested routes with a shared AppShell layout using <Outlet /> and a friendly 404 NotFound fallback route.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Shared Layout Using Outlet',
        language: 'tsx',
        code: `import { Outlet } from 'react-router';

export function AppShell() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1"><Outlet /></main>
    </div>
  );
}`,
      },
    ],
    quizQuestionIds: ['q-m14-1', 'q-m14-2'],
    officialDocs: [
      { title: 'React Router – Routing Guide', url: 'https://reactrouter.com/start/declarative/routing' },
    ],
  },
  {
    id: 'params-queries-and-route-guards',
    moduleId: 'm14',
    moduleNumber: 14,
    moduleSlug: '14-routing',
    slug: 'params-queries-and-route-guards',
    title: 'Dynamic Params, Query Strings & Protected Routes',
    difficulty: 'Intermediate',
    prerequisites: ['client-routing-and-layouts'],
    definition:
      "A route can include an ID, a filter or a rule about who can view a page.",
    whyItExists:
      "Two people can open the same link and see the same product and sort order.",
    internalWorking:
      "Read the ID from the path and the filter from the query after the question mark. A page can redirect visitors, but the server must still check access.",
    visualExplanation: {
      summary: '/orders/42?tab=items -> useParams().orderId ("42") + useSearchParams().get("tab") ("items")',
      steps: [
        { label: 'Dynamic ID (`:orderId`)', detail: 'One `<OrderPage />` works for order #1, #42, or #999.' },
        { label: 'Shareable Filters (`?...`)', detail: 'Filters saved in URL survive browser refreshes and Back clicks.' },
        { label: 'Route Guard UX', detail: 'Redirects unauthenticated users smoothly; backend still protects private data.' },
      ],
    },
    simulatorId: 'app-routing-lab',
    whereToUse: ["Put product IDs and shareable filters in the address."],
    whereNotToUse: ["Keep private information out of links."],
    practicalScenarios: [
      { title: 'Shareable Filter Link', description: 'Copying /technologies?compare=react-vs-nextjs opens that exact comparison.' },
    ],
    commonMistakes: [
      'Declaring /lessons/:lessonId in routes but trying to read useParams().id (id will be undefined!).',
      'Thinking hiding an /admin route in React stops someone from calling your backend API directly.',
    ],
    relatedErrors: ['dynamic-route-param-undefined', 'frontend-only-auth-bypass'],
    rootCauseExplanations: [
      'The variable name in useParams() must match the exact name written after : in the <Route path>!',
    ],
    solutions: [
      'Match :param names carefully and show a helpful message if an ID is missing or unknown.',
    ],
    bestPractices: [
      'Put search, page number, and sort filters in useSearchParams() whenever users might share or refresh that screen.',
    ],
    relatedConcepts: ['xss-secrets-and-frontend-auth', 'client-routing-and-layouts'],
    aiPrompts: [
      {
        label: 'Save Filters in the URL',
        prompt: 'Move this search and category filter from local useState into React Router useSearchParams so refreshing keeps the filters.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Reading a Route Param & Query Param',
        language: 'tsx',
        code: `const { lessonId } = useParams();
const [searchParams, setSearchParams] = useSearchParams();
const sort = searchParams.get('sort') ?? 'newest';`,
      },
    ],
    quizQuestionIds: ['q-m14-3', 'q-m14-4'],
    officialDocs: [
      { title: 'URL Search Params – React Router', url: 'https://reactrouter.com/api/hooks/useSearchParams' },
    ],
  },

  // Module 15
  {
    id: 'controlled-uncontrolled-forms',
    moduleId: 'm15',
    moduleNumber: 15,
    moduleSlug: '15-forms',
    slug: 'controlled-uncontrolled-forms',
    title: 'Controlled & Uncontrolled Inputs & Submission',
    difficulty: 'Beginner',
    prerequisites: ['event-handling-and-propagation'],
    definition:
      "React can keep track of an input as you type, or the browser can hold its value until you need it.",
    whyItExists:
      "An email check needs the current text. A simple sign-up form might only need the text when you submit.",
    internalWorking:
      "A controlled field gets its value from React state. An uncontrolled field stores its value in the browser, where you can read it on submit.",
    visualExplanation: {
      summary: 'Controlled (React Tracks Every Key) vs Uncontrolled (Read Once on Submit)',
      steps: [
        { label: 'Controlled', detail: '`value={email}` + `onChange` keeps React synced on every keystroke.' },
        { label: 'Uncontrolled', detail: '`defaultValue="..."` + `new FormData(e.currentTarget)` reads values on submit.' },
        { label: 'Start With ""', detail: 'Always initialize controlled text inputs with `useState("")`, never `useState()`.' },
      ],
    },
    simulatorId: 'app-form-lab',
    whereToUse: ["Use React state for instant feedback. Let the browser hold the text if you only need it on submit."],
    whereNotToUse: ["Avoid switching an input between the two approaches while someone is typing."],
    practicalScenarios: [
      { title: 'Live Email Check', description: 'Controlled input updates validation status cleanly as the user types.' },
    ],
    commonMistakes: [
      'Starting with useState() (undefined) and passing value={email}, causing a controlled/uncontrolled warning.',
      'Forgetting e.preventDefault() on onSubmit, making the page reload and lose everything.',
    ],
    relatedErrors: ['controlled-uncontrolled-warning', 'readonly-value-without-onchange', 'missing-prevent-default-reload'],
    rootCauseExplanations: [
      'Passing value={undefined} makes an input uncontrolled, and setting it to "a" later flips it to controlled.',
    ],
    solutions: [
      'Start controlled text fields with "" (useState("")) or write value={email ?? ""}.',
    ],
    bestPractices: [
      'Disable the Submit button while saving (disabled={isSubmitting}) so users do not accidentally submit twice.',
    ],
    relatedConcepts: ['validation-and-multistep-forms', 'react19-action-and-optimistic-hooks'],
    aiPrompts: [
      {
        label: 'Fix Locked or Warning Inputs',
        prompt: 'Make sure every controlled input starts with an empty string "" (never undefined), has an onChange handler, and prevents form reload.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Clean Controlled Input',
        language: 'tsx',
        code: `const [email, setEmail] = useState('');
<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />`,
      },
    ],
    quizQuestionIds: ['q-m15-1', 'q-m15-2'],
    officialDocs: [
      { title: '<input> – React Docs', url: 'https://react.dev/reference/react-dom/components/input' },
    ],
  },
  {
    id: 'validation-and-multistep-forms',
    moduleId: 'm15',
    moduleNumber: 15,
    moduleSlug: '15-forms',
    slug: 'validation-and-multistep-forms',
    title: 'Validation & Multi-Step Forms',
    difficulty: 'Intermediate',
    prerequisites: ['controlled-uncontrolled-forms'],
    definition:
      "Validation checks answers. A multi-step form splits a long task into smaller screens.",
    whyItExists:
      "People should be able to fix one answer without losing the rest of the form.",
    internalWorking:
      "Check the current step before moving on. Keep answers in a parent component that stays on screen when the step changes.",
    visualExplanation: {
      summary: 'Parent Wizard Holds All Answers -> Step 1 / Step 2 / Review -> Check Rules -> Submit',
      steps: [
        { label: 'Friendly Timing', detail: 'Show error hints after the user finishes typing a field or clicks Next/Submit.' },
        { label: 'Keep Answers Safe', detail: 'Store Step 1 and Step 2 answers in the parent so "Back" never erases anything.' },
      ],
    },
    simulatorId: 'app-form-lab',
    whereToUse: ["Split a form when people can complete it in clear stages."],
    whereNotToUse: ["A short form with a name and email usually fits on one screen."],
    practicalScenarios: [
      { title: '3-Step Checkout', description: 'Validate shipping address before advancing to payment, and keep shipping details intact if going Back.' },
    ],
    commonMistakes: [
      'Losing Step 1 inputs when going Back because each step stored state privately.',
      'Showing bright red errors before the user even finishes typing their first character.',
    ],
    relatedErrors: ['form-step-state-lost', 'form-reset-not-clearing-controlled'],
    rootCauseExplanations: [
      'When a step component leaves the screen, React clears its local useState unless the parent holds the values.',
    ],
    solutions: [
      'Keep multi-step values in the parent (useState / useReducer) or use React Hook Form + Zod for large forms.',
    ],
    bestPractices: [
      'Use clear, polite error messages explaining how to fix the input (e.g., "Include an @ symbol in your email").',
    ],
    relatedConcepts: ['hook-usereducer-and-useid', 'controlled-uncontrolled-forms'],
    aiPrompts: [
      {
        label: 'Keep Multi-Step Answers Intact',
        prompt: 'Lift form values into the parent wizard component so Next and Back never erase user inputs, and validate each step clearly.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Lifted Wizard State Pattern',
        language: 'tsx',
        code: `const [step, setStep] = useState(1);
const [values, setValues] = useState({ name: '', plan: 'Starter' });
// Pass values & updater down to Step1 and Step2!`,
      },
    ],
    quizQuestionIds: ['q-m15-3', 'q-m15-4'],
    officialDocs: [
      { title: 'Sharing State Between Components – React Docs', url: 'https://react.dev/learn/sharing-state-between-components' },
    ],
  },

  // Module 16
  {
    id: 'fetch-axios-rest-and-status',
    moduleId: 'm16',
    moduleNumber: 16,
    moduleSlug: '16-api-communication',
    slug: 'fetch-axios-rest-and-status',
    title: 'Fetch, Axios, REST, CRUD & HTTP Status Codes',
    difficulty: 'Intermediate',
    prerequisites: ['mount-update-unmount-cleanup'],
    definition:
      "An app can ask a server for information or send it a change. The browser includes fetch. Axios is another tool for making these requests.",
    whyItExists:
      "A product list needs different messages when it is loading, empty or unable to load.",
    internalWorking:
      "Send a request and check the response status. With fetch, a 404 still gives you a response, so check whether it succeeded.",
    visualExplanation: {
      summary: 'Send Request -> Check Status Code (response.ok) -> Read JSON -> Show Loading / Error / Empty / Ready',
      steps: [
        { label: '2xx (200, 201)', detail: 'Success! Read the JSON data safely.' },
        { label: '4xx (400, 401, 404)', detail: 'Bad request, login needed, or wrong URL—check `response.ok`!' },
        { label: '5xx (500, 503)', detail: 'Server problem—show a friendly Retry button instead of crashing.' },
      ],
    },
    simulatorId: 'app-api-lab',
    whereToUse: ["Use a request when the app needs current data from another system."],
    whereNotToUse: ["Fixed text that ships with the app needs no request."],
    practicalScenarios: [
      { title: 'Always Plan 4 Screen States', description: 'Loading spinner, friendly Error + Retry, Empty list message, and Ready data.' },
    ],
    commonMistakes: [
      'Forgetting if (!res.ok) and calling res.json() on an HTML 404 page (Unexpected token <).',
      'Forgetting headers: { "Content-Type": "application/json" } when sending POST JSON data.',
    ],
    relatedErrors: ['failed-to-fetch', 'unexpected-token-html-json', 'unhandled-http-error-status'],
    rootCauseExplanations: [
      'fetch() considers any answer from a server (even 404 or 500) a completed response unless you check res.ok.',
    ],
    solutions: [
      'Put your API calls in src/services/ with if (!res.ok) checks and safe error handling.',
    ],
    bestPractices: [
      'Every screen that loads data should cleanly handle loading, empty, error, and success states.',
    ],
    relatedConcepts: ['async-race-conditions-and-cors', 'server-state-vs-client-state'],
    aiPrompts: [
      {
        label: 'Make Fetch Calls Safe',
        prompt: 'Write a small typed apiFetch helper that checks response.ok, handles non-JSON HTML error pages cleanly, and clears loading states in finally.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Safe Fetch Helper Checking response.ok',
        language: 'ts',
        code: `async function fetchJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(\`Request failed with status \${res.status}\`);
  return res.json() as Promise<T>;
}`,
      },
    ],
    quizQuestionIds: ['q-m16-1', 'q-m16-2'],
    officialDocs: [
      { title: 'Fetch API – MDN', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch' },
    ],
  },
  {
    id: 'async-race-conditions-and-cors',
    moduleId: 'm16',
    moduleNumber: 16,
    moduleSlug: '16-api-communication',
    slug: 'async-race-conditions-and-cors',
    title: 'Async Race Conditions, Cancellation & CORS',
    difficulty: 'Intermediate',
    prerequisites: ['fetch-axios-rest-and-status'],
    definition:
      "A race happens when an older request finishes after a newer one. CORS controls when a browser can read a response from another origin.",
    whyItExists:
      "A slow search for shoes should not replace newer results for boots.",
    internalWorking:
      "Cancel or ignore old searches. For a CORS error, check whether the server allows the requesting site to read its response.",
    visualExplanation: {
      summary: 'Old Request "r" (Slow) vs New Request "react" (Fast) -> Cancel Old One with AbortController!',
      steps: [
        { label: 'Race Condition Bug', detail: 'Old slow answer arrives after the new fast answer and overwrites it.' },
        { label: 'AbortController Fix', detail: 'Cleanup cancels old request automatically when search text changes.' },
        { label: 'CORS Safety Lock', detail: 'Browser checks target server headers; frontend code alone cannot force CORS permission.' },
      ],
    },
    simulatorId: 'app-api-lab',
    whereToUse: ["Check request order when results change unexpectedly. Check CORS when the browser blocks a response."],
    whereNotToUse: ["If a request succeeds and the right data arrives, check your filters and display logic first."],
    practicalScenarios: [
      { title: 'Rapid Tab Clicking', description: 'Clicking Tab 1 then Tab 2 immediately never flashes Tab 1’s delayed data inside Tab 2.' },
    ],
    commonMistakes: [
      'Fetching data inside useEffect without canceling obsolete requests.',
      'Showing a red error banner when AbortController cancels an old request (err.name === "AbortError").',
    ],
    relatedErrors: ['cors-blocked-preflight', 'async-race-condition-overwrite', 'failed-to-fetch'],
    rootCauseExplanations: [
      'Browsers enforce CORS based on the server’s response headers, which is why an API might work in Postman yet get blocked in React.',
    ],
    solutions: [
      'Cancel stale requests with AbortController in cleanup (or use TanStack Query), and configure CORS headers on the API server.',
    ],
    bestPractices: [
      'For real-world apps with lots of API fetching, TanStack Query handles cancellation, caching, and retries for you.',
    ],
    relatedConcepts: ['server-state-vs-client-state', 'mount-update-unmount-cleanup'],
    aiPrompts: [
      {
        label: 'Stop Stale API Overwrites',
        prompt: 'Add AbortController cleanup to this fetch useEffect and ignore AbortError so fast typing never shows old search results.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Canceling Stale Requests in useEffect',
        language: 'tsx',
        code: `useEffect(() => {
  const controller = new AbortController();
  fetch(\`/api/search?q=\${query}\`, { signal: controller.signal })
    .then((r) => r.json())
    .then(setResults)
    .catch((err) => { if (err.name !== 'AbortError') setError(err.message); });
  return () => controller.abort();
}, [query]);`,
      },
    ],
    quizQuestionIds: ['q-m16-3', 'q-m16-4'],
    officialDocs: [
      { title: 'Fetching Data with Effects – React Docs', url: 'https://react.dev/reference/react/useEffect#fetching-data-with-effects' },
    ],
  },

  // Module 17
  {
    id: 'client-state-context-zustand-rtk',
    moduleId: 'm17',
    moduleNumber: 17,
    moduleSlug: '17-state-management',
    slug: 'client-state-context-zustand-rtk',
    title: 'Client State: Context, Zustand & Redux Toolkit',
    difficulty: 'Intermediate',
    prerequisites: ['hook-useref-and-usecontext'],
    definition:
      "Client state is information the app manages in the browser, such as whether a menu is open.",
    whyItExists:
      "A single menu is simple. Keeping several panels in sync takes more planning.",
    internalWorking:
      "Start with local state. Move it to a shared parent or use Context when more components need it. Zustand and Redux Toolkit are options for larger shared state.",
    visualExplanation: {
      summary: 'Simple UI? Local State -> App Theme? Context -> Busy Shared App? Zustand / Redux Toolkit',
      steps: [
        { label: 'React Context', detail: 'Zero extra packages; best for theme, language, or logged-in user info.' },
        { label: 'Zustand', detail: 'Lightweight, beginner-friendly external store with tiny setup.' },
        { label: 'Redux Toolkit', detail: 'Structured enterprise store with strict action logs and time-travel DevTools.' },
      ],
    },
    simulatorId: 'app-state-management-lab',
    whereToUse: ["Share state when several parts of the same screen must agree."],
    whereNotToUse: ["Keep private choices such as a single open menu close to that menu."],
    practicalScenarios: [
      { title: 'Drawing App Tool Palette', description: 'Zustand lets the toolbar and canvas share the active brush without updating unrelated panels.' },
    ],
    commonMistakes: [
      'Trying to manage remote server/API caching by hand inside Redux or Zustand instead of using TanStack Query.',
    ],
    relatedErrors: ['context-outside-provider', 'prop-drilling-undefined'],
    rootCauseExplanations: [
      'Putting fast-changing state into one top-level Context forces lots of components to re-render unnecessarily.',
    ],
    solutions: [
      'Keep state as small and local as possible, split Contexts, or use Zustand selectors.',
    ],
    bestPractices: [
      'Pick the simplest state tool that fits your app right now.',
    ],
    relatedConcepts: ['server-state-vs-client-state', 'choosing-libraries-by-requirements'],
    aiPrompts: [
      {
        label: 'Pick the Right State Tool',
        prompt: 'Check if this feature actually needs a global store or if local useState or React Context is simpler and cleaner.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Right-Sizing State Ownership',
        language: 'tsx',
        code: `// 1. Local UI toggle -> useState
// 2. Theme / Locale -> React Context
// 3. Busy multi-panel client workspace -> Zustand`,
      },
    ],
    quizQuestionIds: ['q-m17-1', 'q-m17-2'],
    officialDocs: [
      { title: 'Scaling Up with Reducer and Context – React Docs', url: 'https://react.dev/learn/scaling-up-with-reducer-and-context' },
    ],
  },
  {
    id: 'server-state-vs-client-state',
    moduleId: 'm17',
    moduleNumber: 17,
    moduleSlug: '17-state-management',
    slug: 'server-state-vs-client-state',
    title: 'Server State vs Client State & TanStack Query',
    difficulty: 'Intermediate',
    prerequisites: ['client-state-context-zustand-rtk', 'async-race-conditions-and-cors'],
    definition:
      "The app owns local choices such as an open panel. A server owns records such as orders, and the app displays a copy.",
    whyItExists:
      "Someone else can change an order while you are looking at it.",
    internalWorking:
      "Keep the panel choice in React. Refresh the order data when needed. A query library can save and reuse a copy of the response.",
    visualExplanation: {
      summary: 'Client State (Browser UI Memory) vs Server State (Cached Copy from Server + Auto Refresh)',
      steps: [
        { label: 'Manual useEffect Fetching', detail: 'Every screen re-fetches from scratch, flashes spinners, and risks race bugs.' },
        { label: 'TanStack Query Cache', detail: 'Shares cached data across screens, avoids duplicate requests, and refreshes neatly.' },
      ],
    },
    simulatorId: 'app-state-management-lab',
    whereToUse: ["Track remote data separately if another person can change it."],
    whereNotToUse: ["A local theme choice usually needs no remote data tool."],
    practicalScenarios: [
      { title: 'Instant Back Navigation', description: 'Clicking Back from a product page shows the product list right away from cache without another loading spinner.' },
    ],
    commonMistakes: [
      'Copying useQuery data into a separate useState inside useEffect, which disconnects the UI from fresh cache updates!',
    ],
    relatedErrors: ['async-race-condition-overwrite', 'redundant-derived-state-desync'],
    rootCauseExplanations: [
      'Copying query results into local useState breaks automatic background refreshes.',
    ],
    solutions: [
      'Use data straight from useQuery and compute filtered lists directly during render.',
    ],
    bestPractices: [
      'Keep remote server cache (TanStack Query) clearly separated from local UI state (useState / Zustand).',
    ],
    relatedConcepts: ['fetch-axios-rest-and-status', 'choosing-libraries-by-requirements'],
    aiPrompts: [
      {
        label: 'Separate Server & Client State',
        prompt: 'Explain how moving API fetching into TanStack Query removes manual loading/error/race-condition state from this page.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Clean Mental Split',
        language: 'tsx',
        code: `// Server State: products from API (TanStack Query)
// Client State: search input text & open drawer (useState)`,
      },
    ],
    quizQuestionIds: ['q-m17-3', 'q-m17-4'],
    officialDocs: [
      { title: 'TanStack Query Overview', url: 'https://tanstack.com/query/latest/docs/framework/react/overview' },
    ],
  },

  // Module 18
  {
    id: 'css-modules-tailwind-and-libraries',
    simulatorId: 'style-scope',
    moduleId: 'm18',
    moduleNumber: 18,
    moduleSlug: '18-styling',
    slug: 'css-modules-tailwind-and-libraries',
    title: 'CSS, CSS Modules, Tailwind & Component Libraries',
    difficulty: 'Beginner',
    prerequisites: ['jsx-and-tsx'],
    definition:
      "CSS controls how a page looks. CSS Modules give styles local names. Tailwind offers small classes for common styles. UI libraries offer ready-made components.",
    whyItExists:
      "Changing the checkout button should only change the profile button when you intend to style both.",
    internalWorking:
      "Apply an accent and switch methods. A shared class affects both examples. The other choices apply a style to Checkout alone.",
    visualExplanation: {
      summary: 'Global CSS (Whole Site) | CSS Modules (Scoped File) | Tailwind (Ready Utility Classes) | UI Kits',
      steps: [
        { label: 'Important Tailwind Rule', detail: 'Always write complete class names like `"bg-cyan-500"`, NEVER ``bg-${color}-500``!' },
        { label: 'UI Libraries', detail: '`shadcn/ui` gives you Tailwind-styled components in your own repo; Material UI gives pre-built Material widgets.' },
      ],
    },
    whereToUse: ["Use shared styles for a consistent look and local styles for a single component."],
    whereNotToUse: ["Avoid adding a second styling library to change one color."],
    practicalScenarios: [
      { title: 'Safe Color Lookup Map', description: 'Map status names to full strings: { ok: "bg-emerald-500", error: "bg-rose-500" }.' },
    ],
    commonMistakes: [
      'Building dynamic Tailwind class strings that disappear in production builds.',
      'Importing a plain .css file with bare button { ... } rules that accidentally restyle every button in the app.',
    ],
    relatedErrors: ['dynamic-tailwind-class-purged', 'global-css-leakage'],
    rootCauseExplanations: [
      'Tailwind checks your text files before running in the browser; it cannot guess dynamically glued strings.',
    ],
    solutions: [
      'Use a plain object dictionary mapping each variant to full literal Tailwind class strings.',
    ],
    bestPractices: [
      'Stick to one main styling system per project so styles stay clean and easy to maintain.',
    ],
    relatedConcepts: ['responsive-ui-and-accessibility', 'choosing-libraries-by-requirements'],
    aiPrompts: [
      {
        label: 'Fix Missing Production Tailwind Styles',
        prompt: 'Find any dynamically glued Tailwind classes like bg-${color}-500 and replace them with a complete static lookup object.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Safe Static Tailwind Color Map',
        language: 'tsx',
        code: `const TONE_CLASSES = {
  ok: 'bg-emerald-500 text-white',
  error: 'bg-rose-500 text-white',
} as const;`,
      },
    ],
    quizQuestionIds: ['q-m18-1', 'q-m18-2'],
    officialDocs: [
      { title: 'Tailwind CSS – Detecting Classes in Source Files', url: 'https://tailwindcss.com/docs/detecting-classes-in-source-files' },
    ],
  },
  {
    id: 'responsive-ui-and-accessibility',
    moduleId: 'm18',
    moduleNumber: 18,
    moduleSlug: '18-styling',
    slug: 'responsive-ui-and-accessibility',
    title: 'Responsive UI & Accessibility (a11y)',
    difficulty: 'Intermediate',
    prerequisites: ['css-modules-tailwind-and-libraries'],
    definition:
      "A responsive page adapts to the available space. An accessible page works for people who use different ways to read or navigate.",
    whyItExists:
      "A button should stay easy to reach on a phone and easy to find with a keyboard.",
    internalWorking:
      "Try several widths. Let content wrap, give controls clear labels and make keyboard focus easy to see.",
    visualExplanation: {
      summary: 'Fluid Widths (No Sideways Scroll) + Real HTML Buttons/Labels + Clear Focus Rings',
      steps: [
        { label: 'Fluid Sizing', detail: 'Use `w-full max-w-md` instead of fixed `w-[600px]` so cards shrink cleanly on phones.' },
        { label: 'Real Buttons', detail: 'Use `<button type="button">` for actions instead of `<div onClick>`.' },
        { label: 'Visible Focus', detail: 'Keep clear focus outlines (`focus-visible:ring-2`) so keyboard users know where they are.' },
      ],
    },
    simulatorId: 'app-responsive-lab',
    whereToUse: ["Check every page at different sizes and try using it with a keyboard."],
    whereNotToUse: ["Avoid fixed widths that force a phone user to scroll sideways."],
    practicalScenarios: [
      { title: 'Phone-Friendly Card Grid', description: '3 columns on desktop smoothly stack into 1 column on phones, with horizontal scroll wrapped around wide code blocks.' },
    ],
    commonMistakes: [
      'Setting fixed pixel widths (560px) that push past 375px mobile screens.',
      'Making clickable <div> tags instead of <button> tags.',
    ],
    relatedErrors: ['mobile-horizontal-overflow', 'global-css-leakage'],
    rootCauseExplanations: [
      'Fixed pixel widths wider than a phone screen force horizontal scrollbars.',
    ],
    solutions: [
      'Let panels shrink and text wrap. Use real buttons and labels so keyboard users can reach each control.',
    ],
    bestPractices: [
      'Test every screen using the Tab key and at 375px mobile width before finishing.',
    ],
    relatedConcepts: ['hook-usereducer-and-useid', 'fragments-and-portals'],
    aiPrompts: [
      {
        label: 'Check Mobile & Keyboard Friendliness',
        prompt: 'Audit this page for horizontal scrolling at 375px mobile width, replace clickable divs with real <button> elements, and keep clear focus rings.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Accessible Fluid Button & Responsive Wrapper',
        language: 'tsx',
        code: `<div className="w-full max-w-md min-w-0">
  <button type="button" className="focus-visible:ring-2 focus-visible:ring-cyan-500">
    Save Changes
  </button>
</div>`,
      },
    ],
    quizQuestionIds: ['q-m18-3', 'q-m18-4'],
    officialDocs: [
      { title: 'Accessibility – MDN', url: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility' },
    ],
  },

  // Module 19
  {
    id: 'browser-storage-and-persistence',
    moduleId: 'm19',
    moduleNumber: 19,
    moduleSlug: '19-storage',
    slug: 'browser-storage-and-persistence',
    title: 'LocalStorage, SessionStorage, IndexedDB, Cookies & Cache API',
    difficulty: 'Intermediate',
    prerequisites: ['fetch-axios-rest-and-status'],
    definition:
      "Browser storage lets a page keep information after it closes or reloads.",
    whyItExists:
      "A theme choice can last for weeks. A temporary draft might only need to last for one tab.",
    internalWorking:
      "Compare what survives a reload. Session storage usually ends with the tab. Local storage can last longer. IndexedDB can hold larger sets of records.",
    visualExplanation: {
      summary: 'LocalStorage (Stays Saved) | SessionStorage (Current Tab Only) | IndexedDB (Large Offline Data)',
      steps: [
        { label: 'LocalStorage', detail: 'Best for dark/light theme, bookmarks, and small progress (~5MB limit).' },
        { label: 'SessionStorage', detail: 'Best for temporary form drafts during one open tab.' },
        { label: 'IndexedDB / Cache API', detail: 'Best for large offline catalogs, photos, and offline-first web apps.' },
      ],
    },
    simulatorId: 'app-storage-lab',
    whereToUse: ["Use browser storage for small preferences and for local work that should survive a reload."],
    whereNotToUse: ["Keep private keys out of browser storage. People can also clear saved data."],
    practicalScenarios: [
      { title: 'Safe Progress Backup', description: 'React Lab saves progress to localStorage and checks imported JSON files carefully before loading them.' },
    ],
    commonMistakes: [
      'Forgetting JSON.stringify(obj) and accidentally saving the useless text "[object Object]".',
      'Crashing the whole app on startup when localStorage contains old or broken text.',
      'Trying to save megabytes of data in localStorage and hitting QuotaExceededError.',
    ],
    relatedErrors: ['localstorage-json-parse-crash', 'localstorage-quota-exceeded', 'localstorage-object-stringified'],
    rootCauseExplanations: [
      'localStorage converts anything you pass into plain text unless you turn objects into JSON strings first.',
    ],
    solutions: [
      'Put storage reads/writes in small helper functions using JSON.stringify, try/catch, and safe defaults.',
    ],
    bestPractices: [
      'Add a version number to your storage key (e.g., my_app_v1) so future updates never clash with old data.',
    ],
    relatedConcepts: ['xss-secrets-and-frontend-auth', 'real-world-architecture-case-studies'],
    aiPrompts: [
      {
        label: 'Add Safe LocalStorage Helper',
        prompt: 'Write a safe localStorage helper with JSON.stringify, try/catch parsing, schema validation, and a clean default fallback.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Safe LocalStorage Read with Fallback',
        language: 'ts',
        code: `function loadSavedTheme(): 'light' | 'dark' {
  try {
    const val = localStorage.getItem('theme');
    return val === 'light' || val === 'dark' ? val : 'dark';
  } catch {
    return 'dark';
  }
}`,
      },
    ],
    quizQuestionIds: ['q-m19-1', 'q-m19-2'],
    officialDocs: [
      { title: 'Web Storage API – MDN', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API' },
    ],
  },
];
