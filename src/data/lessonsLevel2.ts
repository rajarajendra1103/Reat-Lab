import type { ConceptLesson } from '@/types';

export const LESSONS_LEVEL_2: ConceptLesson[] = [
  // Module 9
  {
    id: 'hook-usestate-and-useeffect',
    moduleId: 'm9',
    moduleNumber: 9,
    moduleSlug: '9-basic-hooks',
    slug: 'hook-usestate-and-useeffect',
    title: 'useState & useEffect',
    difficulty: 'Beginner',
    prerequisites: ['mount-update-unmount-cleanup'],
    definition:
      "useState remembers a value. useEffect keeps a component in sync with something outside React.",
    whyItExists:
      "A counter needs a value. A chat also needs to connect to the room you chose.",
    internalWorking:
      "Changing state asks React to render again. When the room changes, the effect cleans up the old connection and starts the new one.",
    visualExplanation: {
      summary: 'useState (Updates Screen) -> Browser Page Updates -> useEffect (Connects to Outside World)',
      steps: [
        { label: 'useState', detail: 'Remembers values across updates. Tip: pass `useState(() => loadOnce())` for slow startup work.' },
        { label: 'useEffect(..., [])', detail: 'Empty `[]` runs once when the component appears and cleans up when it leaves.' },
        { label: 'useEffect(..., [id])', detail: 'Re-runs whenever `id` changes. Leaving off the array runs after EVERY render!' },
      ],
    },
    simulatorId: 'hook-usestate',
    whereToUse: ["Use state for visible changes and effects for keeping outside systems in sync."],
    whereNotToUse: ["A value you can calculate while rendering usually needs no effect."],
    practicalScenarios: [
      { title: 'Browser Tab Title', description: 'Update document.title automatically whenever the unread message count changes.' },
    ],
    commonMistakes: [
      'Updating state inside a useEffect that has NO dependency array, creating an infinite loop crash.',
      'Putting a brand-new {} object or [] array in the dependency list so the effect runs non-stop.',
    ],
    relatedErrors: ['maximum-update-depth-exceeded', 'missing-effect-cleanup', 'stale-closure-effect'],
    rootCauseExplanations: [
      'An effect with no dependency array runs after every screen update—if it calls setState, it triggers another update forever.',
    ],
    solutions: [
      'Include simple values in [...] or move the update directly into the click/change handler.',
    ],
    bestPractices: [
      'Ask first: "Can I do this directly in an event handler or as a simple variable instead of useEffect?"',
    ],
    relatedConcepts: ['hook-useref-and-usecontext', 'dependency-arrays-and-stale-closures'],
    aiPrompts: [
      {
        label: 'Remove Unneeded useEffect',
        prompt: 'Check all useEffect hooks in this component and replace any simple calculations or click reactions with plain variables or event handlers.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Everyday useState + Document Title useEffect',
        language: 'tsx',
        code: `const [unread, setUnread] = useState(0);

useEffect(() => {
  document.title = unread > 0 ? \`(\${unread}) Inbox\` : 'Inbox';
}, [unread]);`,
      },
    ],
    quizQuestionIds: ['q-m9-1', 'q-m9-2'],
    officialDocs: [
      { title: 'useState – React Docs', url: 'https://react.dev/reference/react/useState' },
      { title: 'useEffect – React Docs', url: 'https://react.dev/reference/react/useEffect' },
    ],
  },
  {
    id: 'hook-useref-and-usecontext',
    moduleId: 'm9',
    moduleNumber: 9,
    moduleSlug: '9-basic-hooks',
    slug: 'hook-useref-and-usecontext',
    title: 'useRef & useContext',
    difficulty: 'Beginner',
    prerequisites: ['hook-usestate-and-useeffect'],
    definition:
      "useRef keeps a value between renders. useContext reads a shared value from a parent higher up the page.",
    whyItExists:
      "A form can remember which input to focus. Many buttons can share one theme.",
    internalWorking:
      "Changing a ref alone leaves the screen as it is. Changing the provided theme updates components that read it.",
    visualExplanation: {
      summary: 'useRef (Quiet Pocket / DOM Pointer) | useContext (App-Wide Broadcast Radio)',
      steps: [
        { label: 'useRef for Focus', detail: 'Attach `ref={searchRef}` to an `<input>` and call `searchRef.current?.focus()` on click.' },
        { label: 'useRef for Timer IDs', detail: 'Store `timerRef.current = setTimeout(...)` quietly without triggering renders.' },
        { label: 'useContext Broadcast', detail: 'A top `<ThemeProvider>` broadcasts `dark` / `light` so any nested button can tune in.' },
      ],
    },
    simulatorId: 'hook-useref',
    whereToUse: ["Use a ref to focus an input. Use Context for a value many components read."],
    whereNotToUse: ["If changing a value should update the screen, a ref alone is not enough."],
    practicalScenarios: [
      { title: 'Theme Switcher + Auto-Focus Search', description: 'useContext shares Dark Mode everywhere; useRef focuses the search bar when pressing Ctrl+K.' },
    ],
    commonMistakes: [
      'Using useContext in a component (or test) that forgot to wrap itself inside <Provider>, returning undefined.',
      'Writing value={{ theme, toggle }} inline on <Provider> without useMemo, causing extra child updates.',
    ],
    relatedErrors: ['context-outside-provider', 'stale-state-snapshot-read'],
    rootCauseExplanations: [
      'Creating a new {} object directly inside <Provider value={{ ... }}> looks like a new value on every parent render.',
    ],
    solutions: [
      'Create a small custom helper like useTheme() that gives a clear error message if <ThemeProvider> is missing.',
    ],
    bestPractices: [
      'Keep fast-changing state local and reserve Context for app-wide settings.',
    ],
    relatedConcepts: ['client-state-context-zustand-rtk', 'hook-uselayouteffect-and-imperative'],
    aiPrompts: [
      {
        label: 'Safe Shared Context',
        prompt: 'Build a typed React Context + Provider + custom hook that shows a helpful error message if used outside its Provider.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Focusing an Input with useRef',
        language: 'tsx',
        code: `const inputRef = useRef<HTMLInputElement>(null);
// Inside a button click:
<button type="button" onClick={() => inputRef.current?.focus()}>Focus Search</button>`,
      },
    ],
    quizQuestionIds: ['q-m9-3', 'q-m9-4'],
    officialDocs: [
      { title: 'useRef – React Docs', url: 'https://react.dev/reference/react/useRef' },
      { title: 'useContext – React Docs', url: 'https://react.dev/reference/react/useContext' },
    ],
  },

  // Module 10
  {
    id: 'hook-usereducer-and-useid',
    moduleId: 'm10',
    moduleNumber: 10,
    moduleSlug: '10-intermediate-hooks',
    slug: 'hook-usereducer-and-useid',
    title: 'useReducer & useId',
    difficulty: 'Intermediate',
    prerequisites: ['hook-usestate-and-useeffect'],
    definition:
      "useReducer puts rules for updating state in one function. useId gives a component an ID it can use to connect related elements.",
    whyItExists:
      "A cart needs clear rules for adding and removing items. A form needs labels that point to the right inputs.",
    internalWorking:
      "Send an action to the reducer to calculate the next state. In the other lab, use the same generated ID for an input and its label.",
    visualExplanation: {
      summary: 'dispatch("ACTION") -> Rulebook Function -> Clean Next State | useId -> Safe Label-to-Input Link',
      steps: [
        { label: 'useReducer', detail: 'Button sends an action name -> reducer returns the updated state neatly.' },
        { label: 'Always Stable dispatch', detail: 'You can pass `dispatch` down to child buttons safely.' },
        { label: 'useId', detail: 'Generates unique IDs like `«r1»` so `<label htmlFor={id}>` connects to its exact `<input id={id}>`.' },
      ],
    },
    simulatorId: 'hook-usereducer',
    whereToUse: ["Use a reducer for related changes with clear rules. Use an ID to link a label to its field."],
    whereNotToUse: ["A simple on or off choice rarely needs a reducer. Use IDs from your data for list keys."],
    practicalScenarios: [
      { title: 'Checkout Wizard', description: 'Actions like NEXT_STEP, BACK, and APPLY_COUPON keep form steps clean and easy to test.' },
    ],
    commonMistakes: [
      'Using useId() as a list key.',
      'Editing state.items.push(...) inside a reducer instead of returning [...state.items, item].',
    ],
    relatedErrors: ['direct-state-mutation', 'controlled-uncontrolled-warning'],
    rootCauseExplanations: [
      'Hardcoding id="email" inside a reusable input component breaks label clicking when two email fields appear on the same screen.',
    ],
    solutions: [
      'Call const id = useId() inside reusable input components.',
    ],
    bestPractices: [
      'Keep reducer functions pure (no API calls or timers inside them) so they stay predictable.',
    ],
    relatedConcepts: ['hook-usememo-and-usecallback', 'responsive-ui-and-accessibility'],
    aiPrompts: [
      {
        label: 'Organize Coupled State with useReducer',
        prompt: 'Combine these 4 related useState flags (step, loading, error, data) into a clean TypeScript useReducer.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Accessible Field Using useId',
        language: 'tsx',
        code: `function NameField({ label }: { label: string }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input id={id} type="text" />
    </div>
  );
}`,
      },
    ],
    quizQuestionIds: ['q-m10-1', 'q-m10-2'],
    officialDocs: [
      { title: 'useReducer – React Docs', url: 'https://react.dev/reference/react/useReducer' },
      { title: 'useId – React Docs', url: 'https://react.dev/reference/react/useId' },
    ],
  },
  {
    id: 'hook-usememo-and-usecallback',
    moduleId: 'm10',
    moduleNumber: 10,
    moduleSlug: '10-intermediate-hooks',
    slug: 'hook-usememo-and-usecallback',
    title: 'useMemo & useCallback',
    difficulty: 'Intermediate',
    prerequisites: ['hook-useref-and-usecontext'],
    definition:
      "useMemo can reuse a calculated result. useCallback can reuse a function.",
    whyItExists:
      "A long list may take time to filter. A child may also repeat work when it receives a new function.",
    internalWorking:
      "React compares the values you list as dependencies. If they stay the same, React can reuse the saved result or function.",
    visualExplanation: {
      summary: 'useMemo (Saves Calculation Result) | useCallback (Saves Function Identity)',
      steps: [
        { label: 'Skip Slow Math', detail: '`useMemo` skips re-filtering 5,000 rows when an unrelated dark-mode button toggles.' },
        { label: 'Keep Child Skipped', detail: '`useCallback` + `React.memo` lets a heavy child skip re-rendering when parent updates.' },
      ],
    },
    simulatorId: 'hook-usememo',
    whereToUse: ["Try these tools when repeated work makes a screen slow."],
    whereNotToUse: ["A quick calculation usually costs less effort to keep simple."],
    practicalScenarios: [
      { title: 'Big Data Table', description: 'Saving filtered/sorted rows with useMemo keeps toggling sidebar menus smooth.' },
    ],
    commonMistakes: [
      'Using useCallback on a normal child without React.memo and wondering why the child still re-renders.',
      'Passing an inline style={{ margin: 8 }} object next to useCallback, which breaks React.memo anyway.',
    ],
    relatedErrors: ['defeated-react-memo-inline-prop', 'stale-closure-effect'],
    rootCauseExplanations: [
      'React.memo checks ALL props—even one fresh {} object or arrow function cancels out the skip.',
    ],
    solutions: [
      'Move fast-changing state down into smaller components first; use useMemo/useCallback only where needed.',
    ],
    bestPractices: [
      'Write clean simple code first, and measure speed before adding memoization.',
    ],
    relatedConcepts: ['memoization-virtualization-compiler', 'dependency-arrays-and-stale-closures'],
    aiPrompts: [
      {
        label: 'Check If Memoization Helps Here',
        prompt: 'Check whether useMemo/useCallback in this file are paired with slow calculations or React.memo, and remove any unnecessary wrappers.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Caching Expensive Filter Work with useMemo',
        language: 'tsx',
        code: `const visibleRows = useMemo(
  () => rows.filter((r) => r.name.toLowerCase().includes(query.toLowerCase())),
  [rows, query]
);`,
      },
    ],
    quizQuestionIds: ['q-m10-3', 'q-m10-4'],
    officialDocs: [
      { title: 'useMemo – React Docs', url: 'https://react.dev/reference/react/useMemo' },
      { title: 'useCallback – React Docs', url: 'https://react.dev/reference/react/useCallback' },
    ],
  },

  // Module 11
  {
    id: 'hook-uselayouteffect-and-imperative',
    moduleId: 'm11',
    moduleNumber: 11,
    moduleSlug: '11-advanced-hooks',
    slug: 'hook-uselayouteffect-and-imperative',
    title: 'useLayoutEffect & useImperativeHandle',
    difficulty: 'Advanced',
    prerequisites: ['hook-useref-and-usecontext'],
    definition:
      "useLayoutEffect lets you measure a page before the browser shows it. useImperativeHandle lets a child offer specific actions to its parent.",
    whyItExists:
      "A tooltip needs to fit on screen. A parent may need to focus a child input.",
    internalWorking:
      "Measure the space and adjust the tooltip before it appears. For the input, give the parent a focus action through a ref.",
    visualExplanation: {
      summary: 'DOM Ready -> useLayoutEffect (Measure & Position) -> Browser Draws Screen -> useEffect',
      steps: [
        { label: 'No-Jump Tooltips', detail: '`useLayoutEffect` checks screen edges before the tooltip becomes visible.' },
        { label: 'Safe Ref Controls', detail: '`useImperativeHandle` shares `{ focus, clear }` instead of exposing raw HTML tags.' },
      ],
    },
    simulatorId: 'hook-uselayouteffect',
    whereToUse: ["Use these tools to position a popup or let a parent focus a field."],
    whereNotToUse: ["Keep ordinary screen updates in props and state."],
    practicalScenarios: [
      { title: 'Smart Popover Placement', description: 'Checks if a menu fits below a button and flips it upward before painting.' },
    ],
    commonMistakes: [
      'Using useLayoutEffect in server-rendered pages (Next.js) where there is no browser screen yet.',
    ],
    relatedErrors: ['window-is-not-defined-ssr', 'hydration-mismatch'],
    rootCauseExplanations: [
      'Servers do not have a browser screen or pixel layout, so useLayoutEffect only runs in the browser.',
    ],
    solutions: [
      'Use normal useEffect by default; switch to useLayoutEffect only if you see a layout jump/flicker.',
    ],
    bestPractices: [
      'Keep useLayoutEffect code tiny and focused strictly on measuring/positioning.',
    ],
    relatedConcepts: ['hook-transitions-and-deferred', 'csr-ssr-ssg-isr-hydration'],
    aiPrompts: [
      {
        label: 'Fix Tooltip Jump',
        prompt: 'Move element measurement from useEffect to useLayoutEffect so this tooltip appears in the right spot with zero flicker.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Custom Focus Control in React 19',
        language: 'tsx',
        code: `function FancyInput({ ref }: { ref: React.Ref<{ focus: () => void }> }) {
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => ({ focus: () => inputRef.current?.focus() }));
  return <input ref={inputRef} />;
}`,
      },
    ],
    quizQuestionIds: ['q-m11-1', 'q-m11-2'],
    officialDocs: [
      { title: 'useLayoutEffect – React Docs', url: 'https://react.dev/reference/react/useLayoutEffect' },
      { title: 'useImperativeHandle – React Docs', url: 'https://react.dev/reference/react/useImperativeHandle' },
    ],
  },
  {
    id: 'hook-transitions-and-deferred',
    moduleId: 'm11',
    moduleNumber: 11,
    moduleSlug: '11-advanced-hooks',
    slug: 'hook-transitions-and-deferred',
    title: 'useTransition & useDeferredValue',
    difficulty: 'Advanced',
    prerequisites: ['hook-usememo-and-usecallback'],
    definition:
      "useTransition marks some updates as less urgent. useDeferredValue lets part of the screen use an older value for a little longer.",
    whyItExists:
      "Typing should feel smooth even while a long list is updating.",
    internalWorking:
      "Update the text box right away. Let React work on the results in the background and show when they are catching up.",
    visualExplanation: {
      summary: 'Urgent Typing & Clicks (Instant) vs Heavy Charts & Lists (Background Update)',
      steps: [
        { label: 'useTransition', detail: 'Wrap a tab change in `startTransition(() => setTab("charts"))` and show `isPending`.' },
        { label: 'useDeferredValue', detail: 'Create `const slowQuery = useDeferredValue(query)` when passing a search term to a heavy child list.' },
      ],
    },
    simulatorId: 'hook-usetransition',
    whereToUse: ["Use these tools when typing needs to stay responsive while a large view changes."],
    whereNotToUse: ["The value shown in the text box should update right away."],
    practicalScenarios: [
      { title: 'Smooth Search Box', description: 'Letters appear instantly in the input while the heavy filtered preview catches up right behind.' },
    ],
    commonMistakes: [
      'Wrapping setSearchText(e.target.value) in startTransition, making the text box lag.',
      'Thinking useDeferredValue delays network API requests (it only prioritizes screen rendering, not fetch timers).',
    ],
    relatedErrors: ['unvirtualized-large-list-freeze', 'defeated-react-memo-inline-prop'],
    rootCauseExplanations: [
      'Text inputs need immediate updates so the cursor never lags behind your fingers.',
    ],
    solutions: [
      'Keep input state urgent, and defer only the heavy filtered view with useDeferredValue + React.memo.',
    ],
    bestPractices: [
      'Pair useDeferredValue with React.memo on the heavy child list so React can skip it during fast typing.',
    ],
    relatedConcepts: ['memoization-virtualization-compiler', 'react19-action-and-optimistic-hooks'],
    aiPrompts: [
      {
        label: 'Keep Search Input Smooth',
        prompt: 'Keep the controlled input immediate and wrap the heavy filtered list with useDeferredValue + React.memo so typing never stutters.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Keeping Typing Smooth with useDeferredValue',
        language: 'tsx',
        code: `const [query, setQuery] = useState('');
const deferredQuery = useDeferredValue(query);
// Input reads urgent \`query\`; HeavyResults reads \`deferredQuery\`.`,
      },
    ],
    quizQuestionIds: ['q-m11-3', 'q-m11-4'],
    officialDocs: [
      { title: 'useTransition – React Docs', url: 'https://react.dev/reference/react/useTransition' },
      { title: 'useDeferredValue – React Docs', url: 'https://react.dev/reference/react/useDeferredValue' },
    ],
  },

  // Module 12
  {
    id: 'react19-action-and-optimistic-hooks',
    moduleId: 'm12',
    moduleNumber: 12,
    moduleSlug: '12-specialized-hooks',
    slug: 'react19-action-and-optimistic-hooks',
    title: 'useActionState, useOptimistic & useFormStatus',
    difficulty: 'Advanced',
    prerequisites: ['hook-transitions-and-deferred'],
    definition:
      "useActionState tracks the result of an action. useFormStatus tells a button when its form is sending. useOptimistic shows a change while you wait.",
    whyItExists:
      "A person sending a message wants to see it right away and know if it failed.",
    internalWorking:
      "Show a temporary message while sending. When the action finishes, show the saved message or explain why it failed.",
    visualExplanation: {
      summary: 'Submit -> Instant Optimistic Preview + Pending Button -> Confirmed (Save) or Failed (Auto Undo)',
      steps: [
        { label: 'useActionState', detail: 'Manages async form submission results and `isPending` cleanly.' },
        { label: 'useFormStatus (react-dom)', detail: 'Child `<SubmitButton />` turns into "Saving..." without passing any props.' },
        { label: 'useOptimistic', detail: 'Shows instant feedback on click and automatically rolls back if the request fails.' },
      ],
    },
    simulatorId: 'hook-useoptimistic',
    whereToUse: ["Use these Hooks when a form needs to show progress, a result or a temporary change."],
    whereNotToUse: ["If nothing needs to be saved, a local state update may be enough."],
    practicalScenarios: [
      { title: 'Instant Like Button', description: 'Heart count jumps +1 immediately on tap and automatically rolls back if offline.' },
    ],
    commonMistakes: [
      'Putting useFormStatus() in the same component as <form>, so pending stays false forever.',
      'Calling addOptimistic() outside a transition/action.',
    ],
    relatedErrors: ['controlled-uncontrolled-warning', 'missing-prevent-default-reload'],
    rootCauseExplanations: [
      'useFormStatus only listens downward from a parent <form> element to child components inside it.',
    ],
    solutions: [
      'Put <SubmitButton /> in its own small child component inside <form> and import useFormStatus from "react-dom".',
    ],
    bestPractices: [
      'Always show a helpful message if an optimistic action fails and rolls back so users know what happened.',
    ],
    relatedConcepts: ['controlled-uncontrolled-forms', 'external-stores-insertion-debug-use'],
    aiPrompts: [
      {
        label: 'Add Instant Optimistic Like',
        prompt: 'Use React 19 useOptimistic inside startTransition so this button updates right away and rolls back cleanly on error.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Nested SubmitButton Using useFormStatus',
        language: 'tsx',
        code: `import { useFormStatus } from 'react-dom';

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending}>{pending ? 'Saving...' : 'Save'}</button>;
}`,
      },
    ],
    quizQuestionIds: ['q-m12-1', 'q-m12-2'],
    officialDocs: [
      { title: 'useActionState – React Docs', url: 'https://react.dev/reference/react/useActionState' },
      { title: 'useOptimistic – React Docs', url: 'https://react.dev/reference/react/useOptimistic' },
      { title: 'useFormStatus – React DOM Docs', url: 'https://react.dev/reference/react-dom/hooks/useFormStatus' },
    ],
  },
  {
    id: 'external-stores-insertion-debug-use',
    moduleId: 'm12',
    moduleNumber: 12,
    moduleSlug: '12-specialized-hooks',
    slug: 'external-stores-insertion-debug-use',
    title: 'useSyncExternalStore, useInsertionEffect, useDebugValue & use()',
    difficulty: 'Advanced',
    prerequisites: ['react19-action-and-optimistic-hooks'],
    definition:
      "These tools help React read outside data, add styles, label custom Hooks in developer tools and read a promised result.",
    whyItExists:
      "A connection indicator needs the latest status. A loading panel needs to know when data is ready.",
    internalWorking:
      "useSyncExternalStore follows outside changes. Style libraries can use useInsertionEffect. useDebugValue adds a label. The use API can read a promise and wait with Suspense.",
    visualExplanation: {
      summary: 'Browser Store (useSyncExternalStore) | CSS-in-JS (useInsertionEffect) | DevTools Label (useDebugValue) | Flexible Reader (use)',
      steps: [
        { label: 'useSyncExternalStore', detail: 'Reads browser APIs like `navigator.onLine` safely.' },
        { label: 'useInsertionEffect', detail: 'Reserved for CSS-in-JS libraries inserting `<style>` tags.' },
        { label: 'useDebugValue', detail: 'Labels custom hooks cleanly inside React DevTools.' },
        { label: 'use(resource)', detail: 'Unwraps a cached Promise or Context, even inside `if (...)`.' },
      ],
    },
    simulatorId: 'api-use',
    whereToUse: ["Choose the lab that matches your task, such as following an outside store or reading a promised result."],
    whereNotToUse: ["For ordinary form fields and menus, start with useState."],
    practicalScenarios: [
      { title: 'Online / Offline Banner', description: 'useSyncExternalStore updates cleanly whenever Wi-Fi disconnects or reconnects.' },
    ],
    commonMistakes: [
      'Creating a new fetch() Promise inside render and handing it to use().',
      'Returning a brand-new {} object from getSnapshot in useSyncExternalStore -> infinite loop!',
    ],
    relatedErrors: ['use-uncached-promise-loop', 'maximum-update-depth-exceeded'],
    rootCauseExplanations: [
      'useSyncExternalStore expects getSnapshot() to return the same value unless data actually changed.',
    ],
    solutions: [
      'Cache Promises outside the suspending child component, and return primitive or cached snapshots from getSnapshot.',
    ],
    bestPractices: [
      'Remember use() is NOT a Hook—it works inside if statements, though never inside try/catch.',
    ],
    relatedConcepts: ['custom-hooks-and-rules', 'code-splitting-lazy-and-suspense'],
    aiPrompts: [
      {
        label: 'Track Online Status Safely',
        prompt: 'Write a custom hook using useSyncExternalStore to track browser navigator.onLine status cleanly.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Using use() Safely with a Passed Promise',
        language: 'tsx',
        code: `function TipCard({ tipPromise }: { tipPromise: Promise<string> }) {
  const tip = use(tipPromise); // Promise came from parent, not created here!
  return <p>{tip}</p>;
}`,
      },
    ],
    quizQuestionIds: ['q-m12-3', 'q-m12-4'],
    officialDocs: [
      { title: 'useSyncExternalStore – React Docs', url: 'https://react.dev/reference/react/useSyncExternalStore' },
      { title: 'use – React Docs', url: 'https://react.dev/reference/react/use' },
      { title: 'useInsertionEffect – React Docs', url: 'https://react.dev/reference/react/useInsertionEffect' },
      { title: 'useDebugValue – React Docs', url: 'https://react.dev/reference/react/useDebugValue' },
    ],
  },

  // Module 13
  {
    id: 'custom-hooks-and-rules',
    moduleId: 'm13',
    moduleNumber: 13,
    moduleSlug: '13-hook-architecture',
    slug: 'custom-hooks-and-rules',
    title: 'Custom Hooks & Rules of Hooks',
    difficulty: 'Intermediate',
    prerequisites: ['hook-usestate-and-useeffect'],
    definition:
      "A custom Hook is a function that starts with use and brings reusable React behavior together.",
    whyItExists:
      "Two search boxes can share the same waiting logic while keeping their own text.",
    internalWorking:
      "Call Hooks at the top level of a component or custom Hook. React relies on their order to match each call with its saved state.",
    visualExplanation: {
      summary: 'Hook Order [1, 2, 3] Must Stay Identical Every Render | Custom Hooks Share Logic, Not Data',
      steps: [
        { label: 'Always Top-Level', detail: 'Put all hooks at the very top before any `if (!user) return null;` lines.' },
        { label: 'Early Return Crash', detail: 'Calling a hook below an early return changes the hook count and crashes.' },
        { label: 'Separate Memory', detail: 'Two components calling `useToggle()` get their own separate on/off memory.' },
      ],
    },
    simulatorId: 'hook-custom-hooks',
    whereToUse: ["Create a custom Hook when several components repeat the same behavior."],
    whereNotToUse: ["A helper that only formats a date can be a regular function."],
    practicalScenarios: [
      { title: 'Fixing "Rendered More Hooks" Crash', description: 'Moving useEffect above if (!data) return null; immediately aligns hook order.' },
    ],
    commonMistakes: [
      'Putting useEffect or useMemo below an early return.',
      'Thinking two buttons using useCounter() share the same number (they share the recipe, each gets its own number!).',
    ],
    relatedErrors: ['rendered-more-hooks', 'rendered-fewer-hooks', 'invalid-hook-call'],
    rootCauseExplanations: [
      'An early return skips hooks below it on some renders, breaking React’s numbered hook slots.',
    ],
    solutions: [
      'Put all hooks at the top of the component, and place if (...) checks inside effects or JSX below.',
    ],
    bestPractices: [
      'Always start custom hook names with use so automated tools verify hook rules for you.',
    ],
    relatedConcepts: ['dependency-arrays-and-stale-closures', 'hook-usestate-and-useeffect'],
    aiPrompts: [
      {
        label: 'Fix Rules of Hooks Error',
        prompt: 'Move all React hooks above any conditional early return statements and put conditions inside the hook callback instead.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Simple Reusable useToggle Hook',
        language: 'tsx',
        code: `function useToggle(initial = false) {
  const [open, setOpen] = useState(initial);
  const toggle = useCallback(() => setOpen((o) => !o), []);
  return { open, toggle };
}`,
      },
    ],
    quizQuestionIds: ['q-m13-1', 'q-m13-2'],
    officialDocs: [
      { title: 'Rules of Hooks – React Docs', url: 'https://react.dev/reference/rules/rules-of-hooks' },
      { title: 'Reusing Logic with Custom Hooks – React Docs', url: 'https://react.dev/learn/reusing-logic-with-custom-hooks' },
    ],
  },
  {
    id: 'dependency-arrays-and-stale-closures',
    moduleId: 'm13',
    moduleNumber: 13,
    moduleSlug: '13-hook-architecture',
    slug: 'dependency-arrays-and-stale-closures',
    title: 'Dependency Arrays & Stale Closures',
    difficulty: 'Intermediate',
    prerequisites: ['custom-hooks-and-rules'],
    definition:
      "A function can remember a value from an earlier render. When that value is out of date, this is called a stale closure.",
    whyItExists:
      "A saved callback might still read the old topic after you choose a new one.",
    internalWorking:
      "Change the topic and compare it with the saved callback. For effects, list the changing values they read so React knows when to run them again.",
    visualExplanation: {
      summary: 'Old Snapshot Stuck at 0 (Stale Closure) vs Functional Updater `c => c + 1` (Always Fresh)',
      steps: [
        { label: 'The Stuck Timer Bug', detail: 'Empty `[]` freezes `count = 0` inside the timer -> counter gets stuck at 1.' },
        { label: 'Easy Fix: `c => c + 1`', detail: 'Updater functions always receive the latest count without restarting the timer.' },
        { label: 'Honest Dependencies', detail: 'List every prop/state variable the effect reads so React refreshes it when needed.' },
      ],
    },
    simulatorId: 'hook-useeffect',
    whereToUse: ["Check what an effect reads when a timer or connection keeps using old information."],
    whereNotToUse: ["Avoid removing dependencies just to stop an effect from running."],
    practicalScenarios: [
      { title: '1-Second Stopwatch', description: 'setSeconds(s => s + 1) counts smoothly 1, 2, 3, 4... without getting stuck at 1.' },
    ],
    commonMistakes: [
      'Hiding dependency warnings and ending up with buttons or timers acting on old data.',
      'Creating a new {} object during render and listing it in [...] dependencies, causing the effect to loop endlessly.',
    ],
    relatedErrors: ['stale-closure-effect', 'maximum-update-depth-exceeded'],
    rootCauseExplanations: [
      'Leaving dependencies out of [...] prevents React from updating the function’s variables when state changes.',
    ],
    solutions: [
      'Use prev => ... inside timers/callbacks, or keep dependencies simple and honest.',
    ],
    bestPractices: [
      'Treat dependency warnings as helpful hints—simplify the effect instead of silencing the linter.',
    ],
    relatedConcepts: ['hook-usestate-and-useeffect', 'hook-usememo-and-usecallback'],
    aiPrompts: [
      {
        label: 'Fix Stuck Timer / Stale Value',
        prompt: 'Find any stale closures in this useEffect or callback and fix them cleanly using functional updaters or honest dependencies.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Fixing a Stuck Interval Timer',
        language: 'tsx',
        code: `useEffect(() => {
  const id = setInterval(() => setSeconds((s) => s + 1), 1000);
  return () => clearInterval(id);
}, []);`,
      },
    ],
    quizQuestionIds: ['q-m13-3', 'q-m13-4'],
    officialDocs: [
      { title: 'Removing Effect Dependencies – React Docs', url: 'https://react.dev/learn/removing-effect-dependencies' },
    ],
  },
];
