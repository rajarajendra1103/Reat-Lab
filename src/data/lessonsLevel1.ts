import type { ConceptLesson } from '@/types';

export const LESSONS_LEVEL_1: ConceptLesson[] = [
  {
    id: 'react-and-react-dom',
    moduleId: 'm1',
    moduleNumber: 1,
    moduleSlug: '1-introduction',
    slug: 'react-and-react-dom',
    title: 'React & React DOM',
    difficulty: 'Beginner',
    prerequisites: [],
    definition:
      "React decides what to show on the screen. React DOM puts those changes on the web page.",
    whyItExists:
      "When someone clicks Like, you want the number to change without rebuilding the page.",
    internalWorking:
      "React works out the next view. React DOM then updates the parts of the page that changed.",
    visualExplanation: {
      summary: 'Your Component -> Screen Plan (React) -> Small Updates -> Live Webpage (React DOM)',
      steps: [
        { label: '1. You Describe the UI', detail: 'A component says what buttons, text, and cards should appear right now.' },
        { label: '2. React Checks Differences', detail: 'React compares your new plan against the previous screen in memory.' },
        { label: '3. React DOM Updates the Page', detail: 'Only the changed text or buttons get updated in the browser—fast and smooth.' },
      ],
    },
    simulatorId: 'rendering-timeline',
    whereToUse: ["Use React for screens that change when someone clicks, types or receives new information."],
    whereNotToUse: ["A page that only shows a paragraph and a photo may need just HTML and CSS."],
    practicalScenarios: [
      { title: 'Starting Up Your App', description: 'src/main.tsx connects <App /> to <div id="root"></div> in index.html using createRoot.' },
      { title: 'Pop-up Modal Window', description: 'createPortal places a modal directly on document.body so parent boxes never clip it.' },
    ],
    commonMistakes: [
      'Installing two different versions of react and react-dom (both should always match!).',
      'Using the old ReactDOM.render() style (removed in React 19) instead of createRoot().render().',
      'Renaming <div id="root"> in index.html without updating main.tsx.',
    ],
    relatedErrors: ['invalid-hook-call', 'target-container-not-dom-element', 'invalid-element-type'],
    rootCauseExplanations: [
      'If react and react-dom versions do not match, React’s internal hook system gets confused and crashes.',
      'If index.html does not have <div id="root">, createRoot receives null and cannot start the app.',
    ],
    solutions: [
      'Keep react and react-dom on the exact same version in package.json.',
      'Make sure index.html has <div id="root"></div> matching src/main.tsx.',
    ],
    bestPractices: [
      'Keep src/main.tsx short and clean: load CSS, wrap <App /> in <StrictMode>, and mount once.',
      'Let React update the screen for you instead of writing manual DOM edits.',
    ],
    relatedConcepts: ['spa-and-declarative-ui', 'jsx-and-tsx', 'dom-virtual-dom-reconciliation'],
    aiPrompts: [
      {
        label: 'Check App Startup Files',
        prompt: 'Check src/main.tsx and index.html to confirm React 19 createRoot mounts onto an existing #root element and that react and react-dom versions match.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Standard App Startup File (main.tsx)',
        language: 'tsx',
        code: `import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);`,
      },
    ],
    quizQuestionIds: ['q-m1-1', 'q-m1-2'],
    officialDocs: [
      { title: 'createRoot – React Docs', url: 'https://react.dev/reference/react-dom/client/createRoot' },
    ],
  },
  {
    id: 'spa-and-declarative-ui',
    moduleId: 'm1',
    moduleNumber: 1,
    moduleSlug: '1-introduction',
    slug: 'spa-and-declarative-ui',
    title: 'SPA & Declarative UI',
    difficulty: 'Beginner',
    prerequisites: ['react-and-react-dom'],
    definition:
      "A single-page app can switch views without loading a whole new page. Declarative means you describe what each view should show.",
    whyItExists:
      "A shopping page can show a loading message, a list of items or an error in the same space.",
    internalWorking:
      "Keep track of the current status. React uses it to choose which view to show.",
    visualExplanation: {
      summary: 'Old Way (Manual HTML Steps) vs React Way (Describe Screen for Each State)',
      steps: [
        { label: 'Manual Way (Fragile)', detail: 'You have to remember to hide the spinner, remove the red error, and show the badge on every click.' },
        { label: 'React Declarative Way', detail: 'You simply write: if loading show spinner; if error show message; otherwise show content.' },
        { label: 'Smooth Page Swaps (SPA)', detail: 'Clicking links changes the URL and view instantly without flashing or reloading the browser.' },
      ],
    },
    simulatorId: 'conditional-rendering',
    whereToUse: ["Use one app with several views when people often switch between them."],
    whereNotToUse: ["For a simple set of articles, separate pages may be easier to publish."],
    practicalScenarios: [
      { title: 'Save Status Label', description: 'Show "Saving..." while working, "Saved" when done, or "Try again" if something failed.' },
    ],
    commonMistakes: [
      'Using document.querySelector inside React to manually add or remove CSS classes.',
      'Forgetting static host rewrite rules so refreshing a deep page like /settings shows a server 404.',
    ],
    relatedErrors: ['route-refresh-404', 'plain-variable-not-rerendering'],
    rootCauseExplanations: [
      'Static web hosts look for physical files on disk unless told to send unknown URLs back to index.html.',
    ],
    solutions: [
      'Add SPA rewrite rules (public/_redirects for Netlify, vercel.json for Vercel) before publishing.',
      'Control screen changes with React state and conditional JSX instead of manual DOM queries.',
    ],
    bestPractices: [
      'Ask yourself: "What should the screen show when loading, empty, broken, or ready?"',
    ],
    relatedConcepts: ['react-and-react-dom', 'client-routing-and-layouts', 'production-builds-and-spa-hosting'],
    aiPrompts: [
      {
        label: 'Make UI Declarative',
        prompt: 'Replace manual document.querySelector edits in this component with clean React state and conditional rendering.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Declarative Save Status Badge',
        language: 'tsx',
        code: `function SaveBadge({ isSaving, saved }: { isSaving: boolean; saved: boolean }) {
  if (isSaving) return <span>Saving...</span>;
  if (saved) return <span>Saved</span>;
  return <span>Unsaved changes</span>;
}`,
      },
    ],
    quizQuestionIds: ['q-m1-3', 'q-m1-4'],
    officialDocs: [
      { title: 'Reacting to Input with State – React Docs', url: 'https://react.dev/learn/reacting-to-input-with-state' },
    ],
  },
  {
    id: 'jsx-and-tsx',
    simulatorId: 'jsx-preview',
    moduleId: 'm1',
    moduleNumber: 1,
    moduleSlug: '1-introduction',
    slug: 'jsx-and-tsx',
    title: 'JSX & TSX',
    difficulty: 'Beginner',
    prerequisites: ['react-and-react-dom'],
    definition:
      "JSX lets you describe a screen inside JavaScript. TSX lets you do the same in TypeScript.",
    whyItExists:
      "A profile card can show a different name and status for each person while keeping the same design.",
    internalWorking:
      "Put a changing value inside curly braces. React displays the value, and TypeScript can catch a wrong type before you run the app.",
    visualExplanation: {
      summary: 'HTML-Like JSX -> TypeScript Spellcheck (TSX) -> Plain JavaScript -> Screen',
      steps: [
        { label: '1. Write Tags + {Values}', detail: 'Use curly braces `{}` inside tags whenever you want to insert JavaScript values like `{userName}`.' },
        { label: '2. TypeScript Safety Check', detail: 'TSX warns you immediately if you misspell a prop name or forget a required value.' },
        { label: '3. Automatic Translation', detail: 'Vite turns JSX into fast plain JavaScript when saving or building.' },
      ],
    },
    whereToUse: ["Use JSX to combine text, values and controls in a component."],
    whereNotToUse: ["A calculation that returns only a number can stay in plain JavaScript."],
    practicalScenarios: [
      { title: 'Catching AI Typos Early', description: 'If an AI assistant forgets a required title prop on a card, TSX highlights it in red right away.' },
    ],
    commonMistakes: [
      'Writing class= instead of className= or for= instead of htmlFor=.',
      'Returning two side-by-side tags without wrapping them in a parent tag or empty fragment <>...</>.',
      'Printing {user} directly and crashing with "Objects are not valid as a React child".',
    ],
    relatedErrors: ['objects-not-valid-react-child', 'lowercase-component-tag'],
    rootCauseExplanations: [
      'A JavaScript function can only return one item, so multiple tags need a wrapper like <>...</>.',
      'React knows how to show words and numbers on screen, not raw JavaScript objects.',
    ],
    solutions: [
      'Wrap sibling tags in <>...</> and display simple text/number fields like {user.name}.',
      'Start custom React component names with a Capital Letter (<Card />) so React knows it is your component, not an HTML tag.',
    ],
    bestPractices: [
      'Keep JSX easy to scan—if a block gets crowded, save helper values in clear variables above return.',
    ],
    relatedConcepts: ['functional-vs-class-components', 'fragments-and-portals'],
    aiPrompts: [
      {
        label: 'Add Clean TypeScript Props',
        prompt: 'Convert this JSX component to TypeScript (.tsx) with clear prop types and no any shortcuts.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Simple Beginner-Friendly TSX Component',
        language: 'tsx',
        code: `interface AlertProps {
  tone: 'info' | 'error';
  message: string;
}

export function Alert({ tone, message }: AlertProps) {
  return <div role="alert" data-tone={tone}>{message}</div>;
}`,
      },
    ],
    quizQuestionIds: ['q-m1-5', 'q-m1-6'],
    officialDocs: [
      { title: 'Writing Markup with JSX – React Docs', url: 'https://react.dev/learn/writing-markup-with-jsx' },
    ],
  },

  // Module 2
  {
    id: 'functional-vs-class-components',
    simulatorId: 'component-types',
    moduleId: 'm2',
    moduleNumber: 2,
    moduleSlug: '2-components',
    slug: 'functional-vs-class-components',
    title: 'Functional vs Class Components',
    difficulty: 'Beginner',
    prerequisites: ['jsx-and-tsx'],
    definition:
      "A component is a piece of the screen. You can build it with a function or a class.",
    whyItExists:
      "You may see both styles in existing apps. Most new React code uses functions.",
    internalWorking:
      "Both counters remember clicks. Switching from a function component to a class component replaces the counter and resets its value.",
    visualExplanation: {
      summary: 'Functional Components (99% of Modern React) vs Class Components (Error Boundaries Only)',
      steps: [
        { label: 'Functional Components', detail: 'Everyday building blocks: plain functions using hooks like `useState` and `useEffect`.' },
        { label: 'Class Components', detail: 'Legacy style still used for one special job: catching child render crashes (Error Boundaries).' },
      ],
    },
    whereToUse: ["Choose a function for a new component. Learn classes so you can read older projects."],
    whereNotToUse: ["A working class does not need a rewrite just because a function could do the same job."],
    practicalScenarios: [
      { title: 'Updating Old AI Code', description: 'If an AI assistant gives you an old class component with componentDidMount, ask it to convert it into a modern functional component with hooks.' },
    ],
    commonMistakes: [
      'Trying to call useState inside a class component.',
      'Writing {MyCard()} as a normal function call instead of <MyCard /> as a JSX tag.',
    ],
    relatedErrors: ['invalid-hook-call', 'invalid-element-type', 'rendered-more-hooks'],
    rootCauseExplanations: [
      'Calling MyCard() like a plain function blends its hooks into the parent component instead of giving MyCard its own separate memory.',
    ],
    solutions: [
      'Always render components using JSX tags like <MyCard />.',
    ],
    bestPractices: [
      'Keep rendering predictable: given the same inputs and state, a component should return the same UI.',
    ],
    relatedConcepts: ['component-composition-and-reuse', 'error-boundaries-and-recovery'],
    aiPrompts: [
      {
        label: 'Modernize Old Class Component',
        prompt: 'Convert this older React class component into a clean TypeScript functional component using hooks.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Clean Functional Component',
        language: 'tsx',
        code: `export function Greeting({ name }: { name: string }) {
  return <p>Hello, {name}!</p>;
}`,
      },
    ],
    quizQuestionIds: ['q-m2-1', 'q-m2-2'],
    officialDocs: [
      { title: 'Your First Component – React Docs', url: 'https://react.dev/learn/your-first-component' },
    ],
  },
  {
    id: 'component-composition-and-reuse',
    moduleId: 'm2',
    moduleNumber: 2,
    moduleSlug: '2-components',
    slug: 'component-composition-and-reuse',
    title: 'Parent, Child, Composition & Reuse',
    difficulty: 'Beginner',
    prerequisites: ['functional-vs-class-components'],
    definition:
      "You can build a page by putting small components together. Each component can be used more than once.",
    whyItExists:
      "Three product cards can share one design. A change to that design applies to all three.",
    internalWorking:
      "The page is the parent. Each card is a child that gets its own product details.",
    visualExplanation: {
      summary: 'Parent Box -> Reusable Child Bricks -> Flexible `children` Slots',
      steps: [
        { label: 'Copy-Paste Trap', detail: 'Duplicating cards across pages causes mismatched spacing and double bug-fixing work.' },
        { label: 'Reusable Component', detail: 'Build one `<StatCard />` and pass different titles and numbers via props.' },
        { label: 'Composition (`children`)', detail: 'Use `<Card>...</Card>` as a flexible container so it can hold any content cleanly.' },
      ],
    },
    simulatorId: 'component-tree-builder',
    whereToUse: ["Make a component for a repeated card or a section with its own job."],
    whereNotToUse: ["A single heading rarely needs its own component."],
    practicalScenarios: [
      { title: '4-Card Dashboard Row', description: 'One <StatCard> component rendered four times with different titles, numbers, and icons.' },
    ],
    commonMistakes: [
      'Defining function Child() {} inside function Parent() {}, which wipes out Child’s input text and state every time Parent updates.',
      'Copy-pasting 150 lines of card markup instead of making one shared component.',
    ],
    relatedErrors: ['nested-component-definition-reset', 'invalid-element-type'],
    rootCauseExplanations: [
      'A component created inside another component gets rebuilt as a brand-new function on every render, forcing React to throw away its old state.',
    ],
    solutions: [
      'Always define every component at the top level of its file (outside other components).',
    ],
    bestPractices: [
      'Use children to pass inner JSX instead of adding 15 boolean flags like showHeaderIconSmall.',
    ],
    relatedConcepts: ['passing-props-and-defaults', 'children-callbacks-and-drilling'],
    aiPrompts: [
      {
        label: 'Turn Repeated UI into Reusable Brick',
        prompt: 'Find repeated JSX blocks in this page and extract one clean reusable component using props and children.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Reusable Card Using children',
        language: 'tsx',
        code: `export function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border p-4">
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}`,
      },
    ],
    quizQuestionIds: ['q-m2-3', 'q-m2-4'],
    officialDocs: [
      { title: 'Passing JSX as Children – React Docs', url: 'https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children' },
    ],
  },

  // Module 3
  {
    id: 'passing-props-and-defaults',
    moduleId: 'm3',
    moduleNumber: 3,
    moduleSlug: '3-props',
    slug: 'passing-props-and-defaults',
    title: 'Passing Props & Default Values',
    difficulty: 'Beginner',
    prerequisites: ['component-composition-and-reuse'],
    definition:
      "Props are the details a parent gives a child component. A default fills in a missing value.",
    whyItExists:
      "One profile card can show many people. A missing name can appear as Guest.",
    internalWorking:
      "The parent passes a name. A default applies when the name is missing or undefined. An empty string stays empty.",
    visualExplanation: {
      summary: 'Parent Sends Settings -> Child Reads Props (Uses Default If Left Out)',
      steps: [
        { label: 'Parent Hands Down Data', detail: '<UserBadge name="Ada" role="Admin" /> sends read-only values.' },
        { label: 'Child Reads & Defaults', detail: 'If `role` is omitted, `{ role = "Member" }` safely uses "Member".' },
      ],
    },
    simulatorId: 'props-data-flow',
    whereToUse: ["Pass details such as a name or price from a page to a card."],
    whereNotToUse: ["Avoid copying a prop into state unless you need a separate editable value."],
    practicalScenarios: [
      { title: 'Default Button Style', description: 'Setting variant = "primary" lets callers write <Button label="Save" /> without repeating common options.' },
    ],
    commonMistakes: [
      'Thinking default values apply when passing null (defaults only trigger when a prop is undefined or omitted).',
      'Sorting or pushing directly into an array received via props.',
      'Forwarding custom props like isActive onto a native <button {...rest}> tag, causing React warnings.',
    ],
    relatedErrors: ['mutating-props-directly', 'unknown-dom-prop-warning', 'cannot-read-properties-of-undefined'],
    rootCauseExplanations: [
      'HTML tags like <button> only understand standard HTML attributes, so spreading custom React props onto them triggers warnings.',
    ],
    solutions: [
      'Pull out your custom props first ({ isActive, ...rest }) before spreading ...rest onto HTML tags.',
      'Use ?. (optional chaining) when reading nested fields that might still be loading.',
    ],
    bestPractices: [
      'Use TypeScript interfaces so anyone (and any AI tool) immediately sees which props are required vs optional.',
    ],
    relatedConcepts: ['children-callbacks-and-drilling', 'local-shared-derived-state'],
    aiPrompts: [
      {
        label: 'Clean Up Props & Warnings',
        prompt: 'Destructure custom props explicitly before spreading remaining HTML attributes onto DOM elements and add sensible defaults.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Props with Clean Default Value',
        language: 'tsx',
        code: `function Badge({ label, tone = 'neutral' }: { label: string; tone?: 'neutral' | 'success' }) {
  return <span data-tone={tone}>{label}</span>;
}`,
      },
    ],
    quizQuestionIds: ['q-m3-1', 'q-m3-2'],
    officialDocs: [
      { title: 'Passing Props to a Component – React Docs', url: 'https://react.dev/learn/passing-props-to-a-component' },
    ],
  },
  {
    id: 'children-callbacks-and-drilling',
    moduleId: 'm3',
    moduleNumber: 3,
    moduleSlug: '3-props',
    slug: 'children-callbacks-and-drilling',
    title: 'Children, Callbacks & Prop Drilling',
    difficulty: 'Beginner',
    prerequisites: ['passing-props-and-defaults'],
    definition:
      "A parent can give a child content or a function to call. Passing the same value through several layers is called prop drilling.",
    whyItExists:
      "A card can display a button while the page decides what happens when someone clicks it.",
    internalWorking:
      "The parent sends data down. The child calls the function it received to let the parent know what happened.",
    visualExplanation: {
      summary: 'Data Flows Down (Props & children) | Signals Flow Up (Callbacks) | Too Many Hops = Prop Drilling',
      steps: [
        { label: 'children Slot', detail: '<Card><Chart /></Card> puts Chart inside Card cleanly.' },
        { label: 'Callback Up', detail: 'Child runs `props.onDelete(id)` so the Parent removes the item from state.' },
        { label: 'Prop Drilling Warning', detail: 'Passing a prop through 5 middle wrappers just to reach 1 button means it is time for composition or Context.' },
      ],
    },
    simulatorId: 'props-data-flow',
    whereToUse: ["Pass a function when a child needs to tell a parent about a click."],
    whereNotToUse: ["If many layers simply pass the same value along, consider Context."],
    practicalScenarios: [
      { title: 'Search Bar & Results List', description: 'SearchBar calls onQueryChange(text) up to the shared parent, which filters ResultsList.' },
    ],
    commonMistakes: [
      'Writing onClick={onDelete(id)} instead of onClick={() => onDelete(id)}, which triggers deletion immediately when the page loads!',
      'Installing a giant state library just to pass a prop down 1 or 2 levels.',
    ],
    relatedErrors: ['calling-handler-during-render', 'prop-drilling-undefined'],
    rootCauseExplanations: [
      'Putting () after a function name inside JSX runs it right away during rendering instead of waiting for a click.',
    ],
    solutions: [
      'Pass the function name without parentheses (onClick={handleSave}) or wrap arguments in () => onDelete(id).',
    ],
    bestPractices: [
      'Start callback prop names with on (onSave) and local handler names with handle (handleSave).',
    ],
    relatedConcepts: ['hook-useref-and-usecontext', 'event-handling-and-propagation'],
    aiPrompts: [
      {
        label: 'Fix Prop Drilling',
        prompt: 'Simplify this multi-layer prop-drilled component tree using children composition or a clean Context provider.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Callback Prop Passing an Action Upward',
        language: 'tsx',
        code: `function DeleteButton({ id, onDelete }: { id: string; onDelete: (id: string) => void }) {
  return <button type="button" onClick={() => onDelete(id)}>Delete</button>;
}`,
      },
    ],
    quizQuestionIds: ['q-m3-3', 'q-m3-4'],
    officialDocs: [
      { title: 'Sharing State Between Components – React Docs', url: 'https://react.dev/learn/sharing-state-between-components' },
    ],
  },

  // Module 4
  {
    id: 'local-shared-derived-state',
    moduleId: 'm4',
    moduleNumber: 4,
    moduleSlug: '4-state',
    slug: 'local-shared-derived-state',
    title: 'Local, Shared & Derived State',
    difficulty: 'Beginner',
    prerequisites: ['children-callbacks-and-drilling'],
    definition:
      "State is what a component remembers. Local state belongs to one component. Shared state serves several components. Derived values come from other data.",
    whyItExists:
      "A cart and a checkout button should agree on the total.",
    internalWorking:
      "Keep the items in their shared parent. Add up the prices from those items each time the screen updates.",
    visualExplanation: {
      summary: 'Store Minimal Facts in State -> Calculate Everything Else Automatically',
      steps: [
        { label: 'Local State', detail: 'Keep menu open/close or input text inside the single component that uses it.' },
        { label: 'Shared (Lifted) State', detail: 'If two sibling components need the same tab or search text, store it in their closest shared parent.' },
        { label: 'Derived Value', detail: 'Calculate `total` or `filteredList` directly during render instead of saving a duplicate copy.' },
      ],
    },
    simulatorId: 'state-playground',
    whereToUse: ["Use state for a choice the screen must remember, such as the current tab."],
    whereNotToUse: ["If you can calculate a value from existing data, calculate it when needed."],
    practicalScenarios: [
      { title: 'Shopping Cart Totals', description: 'Store only the list of cart items in state; calculate subtotal and item count on the fly.' },
    ],
    commonMistakes: [
      'Storing filteredItems in a second useState and forgetting to update it when items changes.',
      'Using a regular let count = 0 variable instead of useState and wondering why the screen stays stuck at 0.',
    ],
    relatedErrors: ['redundant-derived-state-desync', 'plain-variable-not-rerendering'],
    rootCauseExplanations: [
      'Changing a plain let variable does not tell React to refresh the screen, and resets back to 0 on the next render.',
    ],
    solutions: [
      'Remove duplicate derived state and compute it directly from your main state.',
    ],
    bestPractices: [
      'Before adding a new useState, ask: "Can I calculate this from data I already have?"',
    ],
    relatedConcepts: ['immutability-and-state-preservation', 'hook-usestate-and-useeffect'],
    aiPrompts: [
      {
        label: 'Clean Up Extra State',
        prompt: 'Check this component for duplicate derived state synced with useEffect and replace it with simple inline calculations.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Calculating Totals Directly Without Extra State',
        language: 'tsx',
        code: `function CartSummary({ items }: { items: { price: number }[] }) {
  const total = items.reduce((sum, item) => sum + item.price, 0);
  return <p>{items.length} items · Total: \${total}</p>;
}`,
      },
    ],
    quizQuestionIds: ['q-m4-1', 'q-m4-2'],
    officialDocs: [
      { title: 'Choosing the State Structure – React Docs', url: 'https://react.dev/learn/choosing-the-state-structure' },
    ],
  },
  {
    id: 'immutability-and-state-preservation',
    simulatorId: 'keyed-state',
    moduleId: 'm4',
    moduleNumber: 4,
    moduleSlug: '4-state',
    slug: 'immutability-and-state-preservation',
    title: 'Immutability & State Preservation',
    difficulty: 'Beginner',
    prerequisites: ['local-shared-derived-state'],
    definition:
      "Treat saved state as read-only. React remembers it while the same component keeps its place and identity.",
    whyItExists:
      "When you switch chats, an old message draft could end up with the wrong person.",
    internalWorking:
      "Replace the draft with a new object after each edit. Use a different key for each person to start a fresh draft when switching.",
    visualExplanation: {
      summary: 'Editing Old Array (Screen Stays Frozen) vs Making a Fresh Copy (Screen Updates!)',
      steps: [
        { label: 'Direct Edit Bug', detail: '`items.push(x); setItems(items)` hands React the exact same array -> screen does not update.' },
        { label: 'Fresh Copy Fix', detail: '`setItems(prev => [...prev, x])` creates a new array -> React updates immediately.' },
        { label: 'Resetting with key', detail: 'Giving `<ChatBox key={friendId} />` a new key resets draft text cleanly when switching friends.' },
      ],
    },
    whereToUse: ["Use a new key when a different person or record should start with a blank form."],
    whereNotToUse: ["Keep the key stable when a person should keep their work."],
    practicalScenarios: [
      { title: 'Switching Contacts in Chat', description: 'Passing key={contact.id} to <MessageInput /> clears an unsent draft when clicking a different friend.' },
    ],
    commonMistakes: [
      'Changing a nested property like user.city = "NYC" and calling setUser(user).',
      'Expecting a form to clear automatically when only its userId prop changes without changing key.',
    ],
    relatedErrors: ['direct-state-mutation', 'state-not-resetting-on-prop-change'],
    rootCauseExplanations: [
      'React compares old and new state by reference (Object.is), and reuses component memory at the same screen position unless key changes.',
    ],
    solutions: [
      'Always make a new copy of every array or object level you update.',
    ],
    bestPractices: [
      'Keep state objects simple and flat so making copies stays effortless.',
    ],
    relatedConcepts: ['render-commit-and-batching', 'conditional-and-list-keys'],
    aiPrompts: [
      {
        label: 'Fix State Mutations',
        prompt: 'Look for any places where React state arrays or objects are mutated directly (.push, .sort, property assignment) and replace them with clean immutable copies.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Adding & Removing Items Without Mutating',
        language: 'tsx',
        code: `setTodos((prev) => [...prev, newTodo]); // Add safely
setTodos((prev) => prev.filter((item) => item.id !== removeId)); // Remove safely`,
      },
    ],
    quizQuestionIds: ['q-m4-3', 'q-m4-4'],
    officialDocs: [
      { title: 'Updating Objects in State – React Docs', url: 'https://react.dev/learn/updating-objects-in-state' },
      { title: 'Preserving and Resetting State – React Docs', url: 'https://react.dev/learn/preserving-and-resetting-state' },
    ],
  },

  // Module 5
  {
    id: 'dom-virtual-dom-reconciliation',
    moduleId: 'm5',
    moduleNumber: 5,
    moduleSlug: '5-rendering',
    slug: 'dom-virtual-dom-reconciliation',
    title: 'DOM, Virtual DOM & Reconciliation',
    difficulty: 'Intermediate',
    prerequisites: ['immutability-and-state-preservation'],
    definition:
      "The DOM is the browser’s picture of the page as a tree of elements. React keeps a description of what the screen should show.",
    whyItExists:
      "Changing a single number should leave the rest of the page alone.",
    internalWorking:
      "React compares the new description with the previous one. This is called reconciliation. React DOM applies the needed changes.",
    visualExplanation: {
      summary: 'Old Plan vs New Plan -> Spot Differences -> Update Only Changed Parts',
      steps: [
        { label: '1. Same Tag Type', detail: '<span>Hi</span> -> <span>Bye</span> keeps the DOM box and updates only the text.' },
        { label: '2. Different Tag Type', detail: '<div> -> <section> replaces that whole section with a fresh one.' },
        { label: '3. Keys Help Lists', detail: 'Keys tell React which list row moved instead of overwriting its neighbor.' },
      ],
    },
    simulatorId: 'rendering-timeline',
    whereToUse: ["Use the page tree to understand why one element changed and another stayed the same."],
    whereNotToUse: ["Avoid editing React-managed elements by hand. Your change may disappear on the next update."],
    practicalScenarios: [
      { title: 'Typing in a Search Filter', description: 'You keep typing smoothly inside <input> even while the filtered table below updates on every letter.' },
    ],
    commonMistakes: [
      'Thinking "re-render" means React deletes all HTML on the page.',
      'Swapping wrapper tags like {open ? <Modal><Input /></Modal> : <Drawer><Input /></Drawer>} and losing what was typed in <Input />.',
    ],
    relatedErrors: ['too-many-rerenders', 'maximum-update-depth-exceeded'],
    rootCauseExplanations: [
      'Calling setState directly during rendering makes React restart comparisons in an endless loop.',
    ],
    solutions: [
      'Only call setState inside click/change handlers or guarded effects—never bare inside the render body.',
    ],
    bestPractices: [
      'Keep outer wrapper tags consistent so child inputs keep their focus and state.',
    ],
    relatedConcepts: ['render-commit-and-batching', 'conditional-and-list-keys'],
    aiPrompts: [
      {
        label: 'Explain Unwanted Re-renders',
        prompt: 'Trace why this component re-renders when parent state changes and confirm whether actual browser DOM nodes are changing.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Same Position Keeps Input Focus',
        language: 'tsx',
        code: `// React keeps the <input> alive and only updates the className!
<div className={isDark ? 'bg-slate-900' : 'bg-white'}>
  <input placeholder="Focus stays intact!" />
</div>`,
      },
    ],
    quizQuestionIds: ['q-m5-1', 'q-m5-2'],
    officialDocs: [
      { title: 'Render and Commit – React Docs', url: 'https://react.dev/learn/render-and-commit' },
    ],
  },
  {
    id: 'render-commit-and-batching',
    moduleId: 'm5',
    moduleNumber: 5,
    moduleSlug: '5-rendering',
    slug: 'render-commit-and-batching',
    title: 'Re-rendering, Batching & Render/Commit',
    difficulty: 'Intermediate',
    prerequisites: ['dom-virtual-dom-reconciliation'],
    definition:
      "Rendering means working out what to show. Committing means applying changes to the page. Batching lets React group updates.",
    whyItExists:
      "One click can change several values together without showing an unfinished screen.",
    internalWorking:
      "Queue three updates that each add one. Each uses the previous result, so the count goes up by three.",
    visualExplanation: {
      summary: 'Click -> Group Updates (Batching) -> Plan UI (Render) -> Update Webpage (Commit)',
      steps: [
        { label: 'Trigger', detail: 'A click, keypress, or loaded API response calls a state setter.' },
        { label: 'Batching', detail: 'React waits until your handler finishes so multiple updates become 1 smooth render.' },
        { label: 'Render & Commit', detail: 'React calculates changes in memory, then updates the browser DOM once.' },
      ],
    },
    simulatorId: 'rendering-timeline',
    whereToUse: ["Use a series of updater functions when one change depends on the previous result."],
    whereNotToUse: ["If you already know the final value, one update is enough."],
    practicalScenarios: [
      { title: 'Saving a Form', description: 'Calling setSaving(false) and setSaved(true) after an API call batches into one clean screen update.' },
    ],
    commonMistakes: [
      'Calling setCount(count + 1) three times in one click expecting +3 (you get +1 because count is still the old snapshot!).',
      'Logging console.log(count) right after setCount and thinking React ignored the update.',
    ],
    relatedErrors: ['stale-state-snapshot-read', 'too-many-rerenders'],
    rootCauseExplanations: [
      'State values stay fixed like a snapshot for the whole time a single render or click handler runs.',
    ],
    solutions: [
      'Use prev => prev + 1 when updating based on recent updates, or store the new value in a const nextVal variable first.',
    ],
    bestPractices: [
      'Never trigger side effects (alerts, network calls, timers) directly while rendering.',
    ],
    relatedConcepts: ['hook-usestate-and-useeffect', 'local-shared-derived-state'],
    aiPrompts: [
      {
        label: 'Fix State Snapshot Bug',
        prompt: 'Check where consecutive setState calls or logs read an outdated state snapshot and switch to functional updaters or a local const variable.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Functional Updater vs Snapshot',
        language: 'tsx',
        code: `// Adds +3 cleanly in one batched render:
function addThree() {
  setCount((c) => c + 1);
  setCount((c) => c + 1);
  setCount((c) => c + 1);
}`,
      },
    ],
    quizQuestionIds: ['q-m5-3', 'q-m5-4'],
    officialDocs: [
      { title: 'Queueing a Series of State Updates – React Docs', url: 'https://react.dev/learn/queueing-a-series-of-state-updates' },
    ],
  },

  // Module 6
  {
    id: 'mount-update-unmount-cleanup',
    moduleId: 'm6',
    moduleNumber: 6,
    moduleSlug: '6-lifecycle',
    slug: 'mount-update-unmount-cleanup',
    title: 'Mounting, Updating, Unmounting & Cleanup',
    difficulty: 'Intermediate',
    prerequisites: ['render-commit-and-batching'],
    definition:
      "A component can appear, change and disappear. These stages are called mounting, updating and unmounting.",
    whyItExists:
      "A chat screen should stop listening to the old room when you switch rooms.",
    internalWorking:
      "An effect connects to the selected room. Its cleanup disconnects before the effect connects again and when the screen closes.",
    visualExplanation: {
      summary: 'Appear (Mount) -> Start Timer/Listener -> Change? (Stop Old -> Start New) -> Leave (Unmount & Stop)',
      steps: [
        { label: 'Mount', detail: 'Component enters the screen and starts its external setup.' },
        { label: 'Update', detail: 'Cleanup stops the old setup before starting the updated one.' },
        { label: 'Unmount', detail: 'Component leaves the screen and cleanup shuts everything down cleanly.' },
      ],
    },
    simulatorId: 'lifecycle-simulator',
    whereToUse: ["Use cleanup when a screen opens a connection, starts a timer or listens for events."],
    whereNotToUse: ["A calculation such as adding two prices needs no connection or cleanup."],
    practicalScenarios: [
      { title: 'Escape Key Listener', description: 'Start listening for Escape when a modal opens; stop listening when the modal closes.' },
    ],
    commonMistakes: [
      'Forgetting clearInterval or removeEventListener, causing shortcuts to fire 2x, 3x, 4x after opening/closing a dialog.',
      'Deleting <StrictMode> in dev when it runs setup -> cleanup -> setup twice (React does that on purpose to test your cleanup!).',
    ],
    relatedErrors: ['missing-effect-cleanup', 'async-race-condition-overwrite'],
    rootCauseExplanations: [
      'Without a cleanup return function, each remount adds another running timer or listener on top of the old ones.',
    ],
    solutions: [
      'Always return a () => { ... } cleanup function from useEffect whenever you start a timer, listener, or subscription.',
    ],
    bestPractices: [
      'Keep <StrictMode> turned on while building so missing cleanups get caught right away.',
    ],
    relatedConcepts: ['hook-usestate-and-useeffect', 'async-race-conditions-and-cors'],
    aiPrompts: [
      {
        label: 'Add Missing Effect Cleanup',
        prompt: 'Check every useEffect in this component and add cleanup functions (clearInterval, removeEventListener, AbortController) so nothing leaks.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Clean Timer Setup & Teardown',
        language: 'tsx',
        code: `useEffect(() => {
  const id = setInterval(() => setSeconds((s) => s + 1), 1000);
  return () => clearInterval(id); // Cleanup when leaving!
}, []);`,
      },
    ],
    quizQuestionIds: ['q-m6-1', 'q-m6-2'],
    officialDocs: [
      { title: 'Lifecycle of Reactive Effects – React Docs', url: 'https://react.dev/learn/lifecycle-of-reactive-effects' },
    ],
  },

  // Module 7
  {
    id: 'event-handling-and-propagation',
    moduleId: 'm7',
    moduleNumber: 7,
    moduleSlug: '7-events',
    slug: 'event-handling-and-propagation',
    title: 'Event Handling, Bubbling, Capturing & Prevention',
    difficulty: 'Beginner',
    prerequisites: ['children-callbacks-and-drilling'],
    definition:
      "An event is something like a click or a form submission. A handler is the function that responds.",
    whyItExists:
      "A button inside a card can trigger both the button action and the card action.",
    internalWorking:
      "Most clicks reach the parent too. Stop propagation to keep the click from going farther. Prevent the default action to stop a browser behavior such as submitting a form.",
    visualExplanation: {
      summary: 'Down (Capture) -> Clicked Button (Target) -> Up (Bubble to Parents)',
      steps: [
        { label: 'Capture (Top Down)', detail: 'Optional `onClickCapture` runs from outer box inward.' },
        { label: 'Target & Bubble (Bottom Up)', detail: 'Button runs first, then its parent Card `onClick` also fires unless stopped.' },
        { label: 'Two Handy Controls', detail: '`preventDefault()` stops browser page reloads; `stopPropagation()` stops parent click handlers.' },
      ],
    },
    simulatorId: 'event-propagation',
    whereToUse: ["Use an event handler for a specific action, such as clicking Save."],
    whereNotToUse: ["Allow a click to reach the parent if both controls should respond."],
    practicalScenarios: [
      { title: 'Delete Icon Inside Clickable Card', description: 'Calling e.stopPropagation() on the Delete button deletes the item without opening the card.' },
    ],
    commonMistakes: [
      'Mixing up preventDefault() and stopPropagation().',
      'Forgetting e.preventDefault() on <form onSubmit>, which wipes all React state by refreshing the browser.',
    ],
    relatedErrors: ['missing-prevent-default-reload', 'event-bubbling-double-trigger', 'calling-handler-during-render'],
    rootCauseExplanations: [
      'HTML forms automatically reload the webpage on submit unless JavaScript calls e.preventDefault() (or uses a React 19 form action).',
    ],
    solutions: [
      'Put e.preventDefault() at the top of onSubmit, and e.stopPropagation() on nested buttons inside clickable parents.',
    ],
    bestPractices: [
      'When possible, place action buttons beside links as siblings instead of nesting clickable items inside clickable divs.',
    ],
    relatedConcepts: ['controlled-uncontrolled-forms', 'fragments-and-portals'],
    aiPrompts: [
      {
        label: 'Fix Form Reload & Double Clicks',
        prompt: 'Ensure onSubmit calls e.preventDefault() and nested card buttons call e.stopPropagation() so parent click actions do not fire.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Preventing Reload vs Stopping Bubble',
        language: 'tsx',
        code: `<form onSubmit={(e) => { e.preventDefault(); saveForm(); }}>
  <button type="button" onClick={(e) => { e.stopPropagation(); deleteItem(); }}>
    Delete
  </button>
</form>`,
      },
    ],
    quizQuestionIds: ['q-m7-1', 'q-m7-2'],
    officialDocs: [
      { title: 'Responding to Events – React Docs', url: 'https://react.dev/learn/responding-to-events' },
    ],
  },

  // Module 8
  {
    id: 'conditional-and-list-keys',
    moduleId: 'm8',
    moduleNumber: 8,
    moduleSlug: '8-dynamic-ui',
    slug: 'conditional-and-list-keys',
    title: 'Conditional Rendering, Lists & Keys',
    difficulty: 'Beginner',
    prerequisites: ['immutability-and-state-preservation'],
    definition:
      "A condition chooses what to show. A key tells React which item is which in a list.",
    whyItExists:
      "When you sort a list, a note should stay with its item.",
    internalWorking:
      "Use each item’s stable ID as its key. A position can change when you sort, so using it as the key can move notes to the wrong rows.",
    visualExplanation: {
      summary: 'Unique ID Key (Safe) vs Array Position Index (Mixes Up Rows) vs Random Key (Wipes Typing)',
      steps: [
        { label: 'Unique ID Key (Best)', detail: '`key={item.id}` keeps every input and checkbox with its real item.' },
        { label: 'Index Key Trap', detail: '`key={index}` mixes up row states whenever you add, delete, or sort items.' },
        { label: 'Random Key Trap', detail: '`key={Math.random()}` destroys and rebuilds the row on every keystroke, kicking your cursor out!' },
      ],
    },
    simulatorId: 'list-keys-simulator',
    whereToUse: ["Use a condition for different screen states and a stable key for each item in a list."],
    whereNotToUse: ["Avoid a row number as the key if the order can change."],
    practicalScenarios: [
      { title: 'Sortable Task List', description: 'Each task keeps its own typed note cleanly while moving up or down the list.' },
    ],
    commonMistakes: [
      'Accidentally printing a stray 0 on screen with {items.length && <List />}.',
      'Putting key inside the child component instead of on the outermost tag returned by .map().',
      'Using duplicate tags or names as key, causing React warnings and glitched rows.',
    ],
    relatedErrors: ['missing-list-key', 'duplicate-list-keys', 'index-key-state-mismatch', 'leaked-zero-conditional'],
    rootCauseExplanations: [
      'In JavaScript, 0 && <Badge /> evaluates to 0, and React displays numbers on screen.',
    ],
    solutions: [
      'Write {items.length > 0 && <List />} (explicit true/false) and give every dynamic list item a unique persistent id key.',
    ],
    bestPractices: [
      'Create an item’s unique id once when the item is added, never while rendering.',
    ],
    relatedConcepts: ['fragments-and-portals', 'immutability-and-state-preservation'],
    aiPrompts: [
      {
        label: 'Fix List Keys & Stray Zeroes',
        prompt: 'Inspect all .map() loops and && conditionals here; replace index/random keys with stable IDs and change length && to length > 0 &&.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Safe Conditional & Keyed List',
        language: 'tsx',
        code: `{tasks.length > 0 && (
  <ul>
    {tasks.map((task) => <li key={task.id}>{task.title}</li>)}
  </ul>
)}`,
      },
    ],
    quizQuestionIds: ['q-m8-1', 'q-m8-2'],
    officialDocs: [
      { title: 'Rendering Lists – React Docs', url: 'https://react.dev/learn/rendering-lists' },
      { title: 'Conditional Rendering – React Docs', url: 'https://react.dev/learn/conditional-rendering' },
    ],
  },
  {
    id: 'fragments-and-portals',
    simulatorId: 'portal-preview',
    moduleId: 'm8',
    moduleNumber: 8,
    moduleSlug: '8-dynamic-ui',
    slug: 'fragments-and-portals',
    title: 'Fragments & Portals',
    difficulty: 'Intermediate',
    prerequisites: ['conditional-and-list-keys'],
    definition:
      "A Fragment groups elements without adding a box to the page. A portal displays content in a different part of the page.",
    whyItExists:
      "A popup may need to appear outside a small panel that would cut it off.",
    internalWorking:
      "The portal moves where the message appears in the browser. React still treats it as a child of the original parent, so clicks can reach that parent.",
    visualExplanation: {
      summary: 'Fragment (Invisible Wrapper) | Portal (Teleports Modal HTML to Body While Keeping React Features)',
      steps: [
        { label: 'Invisible Grouping', detail: '`<>...</>` returns two tags cleanly with zero extra HTML wrapper.' },
        { label: 'Keyed Fragment in Lists', detail: 'Use `<Fragment key={id}>...</Fragment>` when a list row returns two sibling tags.' },
        { label: 'Modal Portal', detail: 'HTML mounts at `document.body` (never clipped!), while theme Context still works.' },
      ],
    },
    whereToUse: ["Use a Fragment to group elements or a portal for a popup that needs to escape its container."],
    whereNotToUse: ["Use an ordinary element when you need a box for spacing or a border."],
    practicalScenarios: [
      { title: 'Full-Screen Dialog Popup', description: 'Dialog renders cleanly above everything via createPortal(..., document.body).' },
    ],
    commonMistakes: [
      'Trying to put key={id} on shorthand <> (it needs <Fragment key={id}>).',
      'Being surprised when a Portal modal click triggers an outer card’s onClick.',
    ],
    relatedErrors: ['portal-event-bubbling-surprise', 'missing-list-key'],
    rootCauseExplanations: [
      'Shorthand <> does not accept attributes like key.',
    ],
    solutions: [
      'Import { Fragment } from "react" whenever a fragment inside .map() needs a key.',
    ],
    bestPractices: [
      'Keep modals accessible with Escape-key closing and clean focus handling.',
    ],
    relatedConcepts: ['event-handling-and-propagation', 'responsive-ui-and-accessibility'],
    aiPrompts: [
      {
        label: 'Teleport Modal with Portal',
        prompt: 'Render this Modal using react-dom createPortal into document.body with Escape close and stopPropagation on the modal box.',
      },
    ],
    optionalCodeExamples: [
      {
        title: 'Keyed Fragment Example',
        language: 'tsx',
        code: `import { Fragment } from 'react';

{items.map((item) => (
  <Fragment key={item.id}>
    <dt>{item.term}</dt>
    <dd>{item.meaning}</dd>
  </Fragment>
))}`,
      },
    ],
    quizQuestionIds: ['q-m8-3', 'q-m8-4'],
    officialDocs: [
      { title: 'Fragment – React Docs', url: 'https://react.dev/reference/react/Fragment' },
      { title: 'createPortal – React Docs', url: 'https://react.dev/reference/react-dom/createPortal' },
    ],
  },
];
