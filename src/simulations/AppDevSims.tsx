import { useRef, useState } from 'react';
import type { SimulationMeta } from '@/types';
import { SimFrame } from './SimFrame';

// 1. Routing Lab
export function AppRoutingLabSim({ meta }: { meta: SimulationMeta }) {
  const [simulatedUrl, setSimulatedUrl] = useState('/dashboard/orders?sort=newest');
  const [isSignedIn, setIsSignedIn] = useState(true);
  const [hasOutlet, setHasOutlet] = useState(true);

  const presets = [
    '/',
    '/dashboard/orders?sort=newest',
    '/users/42',
    '/admin',
    '/unknown-page',
  ];

  const [pathOnly, queryStr = ''] = simulatedUrl.split('?');
  const searchParams = new URLSearchParams(queryStr);

  const renderMatch = () => {
    if (pathOnly === '/') {
      return { route: 'Static Route: /', view: 'HomeOverview rendered directly.' };
    }
    if (pathOnly.startsWith('/dashboard')) {
      if (!hasOutlet) {
        return {
          route: 'Nested Route Bug: DashboardLayout (Missing <Outlet />)',
          view: 'Sidebar mounted, but child route hidden because <Outlet /> is missing!',
          warn: true,
        };
      }
      return {
        route: `Nested Route: /dashboard/* + Query (?sort=${searchParams.get('sort') ?? 'none'})`,
        view: `DashboardLayout rendered <Outlet /> -> OrdersPanel sorted by "${searchParams.get('sort') ?? 'default'}".`,
      };
    }
    if (pathOnly.startsWith('/users/')) {
      const id = pathOnly.replace('/users/', '') || 'undefined';
      return {
        route: 'Dynamic Route: /users/:id',
        view: `useParams().id === "${id}" -> Loaded profile for user #${id}.`,
      };
    }
    if (pathOnly === '/admin') {
      if (!isSignedIn) {
        return {
          route: 'Protected Route Guard -> Redirected to /',
          view: '<Navigate to="/" replace /> intercepted unauthenticated UI access (note: backend must also enforce 403!).',
          warn: true,
        };
      }
      return {
        route: 'Protected Route: /admin (Allowed in UI)',
        view: 'AdminConsole rendered for signed-in session.',
      };
    }
    return {
      route: 'Fallback 404 Route: path="*"',
      view: `No route matched "${pathOnly}" -> Friendly 404 recovery page rendered.`,
      warn: true,
    };
  };

  const match = renderMatch();

  const reset = () => {
    setSimulatedUrl('/dashboard/orders?sort=newest');
    setIsSignedIn(true);
    setHasOutlet(true);
  };

  return (
    <SimFrame
      meta={meta}
      onReset={reset}
      steps={[
        'Click preset URLs or edit the simulated browser URL bar to test static, nested, dynamic `:id`, query `?sort=`, protected, and 404 routes.',
        'Toggle `Include <Outlet />` off to reproduce why nested routes vanish when parent layouts omit `<Outlet />`.',
      ]}
      expectedBehavior="Nested layouts render children inside <Outlet />; params and query strings parse cleanly; unknown URLs hit the `*` 404 route."
      incorrectBehavior="Omitting `<Outlet />` hides child routes, and relying only on UI redirects without backend checks does not secure private APIs."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {presets.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setSimulatedUrl(p)}
              className={`rounded-lg px-2.5 py-1 font-mono text-xs ${
                simulatedUrl === p
                  ? 'bg-cyan-600 text-white'
                  : 'border border-slate-300 dark:border-slate-700'
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            value={simulatedUrl}
            onChange={(e) => setSimulatedUrl(e.target.value)}
            aria-label="Simulated URL bar"
            className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
          />
          <label className="flex items-center gap-1.5 text-xs">
            <input
              type="checkbox"
              checked={isSignedIn}
              onChange={(e) => setIsSignedIn(e.target.checked)}
            />
            Signed-in UI flag
          </label>
          <label className="flex items-center gap-1.5 text-xs">
            <input
              type="checkbox"
              checked={hasOutlet}
              onChange={(e) => setHasOutlet(e.target.checked)}
            />
            Include &lt;Outlet /&gt;
          </label>
        </div>

        <div
          className={`rounded-xl border p-4 text-xs ${
            match.warn
              ? 'border-amber-500/40 bg-amber-500/10'
              : 'border-emerald-500/40 bg-emerald-500/10'
          }`}
        >
          <div className="font-mono font-bold">{match.route}</div>
          <p className="mt-1 text-slate-700 dark:text-slate-200">{match.view}</p>
        </div>
      </div>
    </SimFrame>
  );
}

// 2. Form Lab
export function AppFormLabSim({ meta }: { meta: SimulationMeta }) {
  const [controlledEmail, setControlledEmail] = useState('');
  const [step, setStep] = useState<1 | 2>(1);
  const [wizardName, setWizardName] = useState('');
  const [wizardPlan, setWizardPlan] = useState('Starter');
  const [submitting, setSubmitting] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const uncontrolledRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedMsg(null);
    if (!controlledEmail.includes('@')) {
      setErrorMsg('Validation Error: Controlled email must include "@".');
      return;
    }
    setErrorMsg(null);
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 450));
    setSubmitting(false);
    setSubmittedMsg(
      `Submitted! Controlled email="${controlledEmail}", Uncontrolled note="${uncontrolledRef.current?.value ?? ''}", Wizard="${wizardName || 'Anonymous'} (${wizardPlan})"`
    );
  };

  const reset = () => {
    setControlledEmail('');
    setStep(1);
    setWizardName('');
    setWizardPlan('Starter');
    setSubmitting(false);
    setSubmittedMsg(null);
    setErrorMsg(null);
    if (uncontrolledRef.current) uncontrolledRef.current.value = '';
  };

  return (
    <SimFrame
      meta={meta}
      onReset={reset}
      steps={[
        'Compare the Controlled input (live character count) with the Uncontrolled input (read on submit via ref).',
        'Test validation by submitting without `@`, then submit a valid email to observe loading -> success.',
        'Fill Step 1 of the Multi-Step panel, click Step 2, and go Back to confirm lifted parent state preserves your name.',
      ]}
      expectedBehavior="Controlled inputs stay synced on every keystroke; parent-lifted wizard state preserves Step 1 values across Next/Back."
      incorrectBehavior="Leaving controlled initial state `undefined` triggers React warnings; keeping Step 1 state inside an unmounting child wipes inputs."
    >
      <form onSubmit={handleSubmit} className="grid gap-4 @xl:grid-cols-2">
        <div className="space-y-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div className="text-xs font-semibold">Controlled vs Uncontrolled Inputs</div>
          <div>
            <label className="block text-xs font-medium">
              Controlled Email ({controlledEmail.length} chars live)
            </label>
            <input
              type="text"
              value={controlledEmail}
              onChange={(e) => setControlledEmail(e.target.value)}
              placeholder="ada@example.com"
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
          <div>
            <label className="block text-xs font-medium">
              Uncontrolled Note (DOM holds value until submit)
            </label>
            <input
              ref={uncontrolledRef}
              type="text"
              defaultValue="Ship fast"
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
        </div>

        <div className="space-y-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold">Multi-Step State (Lifted in Parent)</span>
            <span className="font-mono text-xs text-cyan-600">Step {step} / 2</span>
          </div>
          {step === 1 ? (
            <div>
              <label className="block text-xs font-medium">Step 1: Project Name</label>
              <input
                type="text"
                value={wizardName}
                onChange={(e) => setWizardName(e.target.value)}
                placeholder="React Lab"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
              />
              <button
                type="button"
                onClick={() => setStep(2)}
                className="mt-3 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-white dark:bg-slate-700"
              >
                Next Step →
              </button>
            </div>
          ) : (
            <div>
              <label className="block text-xs font-medium">Step 2: Tier</label>
              <select
                value={wizardPlan}
                onChange={(e) => setWizardPlan(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
              >
                <option>Starter</option>
                <option>Team</option>
              </select>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="mt-3 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium dark:border-slate-700"
              >
                ← Back (Name Preserved!)
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 @xl:col-span-2">
          <button
            type="submit"
            disabled={submitting}
            className="rounded-lg bg-cyan-600 px-4 py-1.5 text-xs font-medium text-white disabled:opacity-50"
          >
            {submitting ? 'Submitting...' : 'Submit Form'}
          </button>
          {errorMsg && <span className="text-xs font-medium text-rose-500">{errorMsg}</span>}
          {submittedMsg && <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">{submittedMsg}</span>}
        </div>
      </form>
    </SimFrame>
  );
}

// 3. API Lab
export function AppApiLabSim({ meta }: { meta: SimulationMeta }) {
  const [scenario, setScenario] = useState<'200' | 'empty' | '500' | 'cors'>('200');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'empty' | 'error'>('idle');
  const [responseText, setResponseText] = useState('Click "Send Mock Request" to inspect response.');
  const [raceLog, setRaceLog] = useState<string[]>([]);
  const [abortEnabled, setAbortEnabled] = useState(true);

  const sendMockRequest = async () => {
    setStatus('loading');
    setResponseText('Pending local mock request (350ms)...');
    await new Promise((r) => setTimeout(r, 350));

    if (scenario === '200') {
      setStatus('success');
      setResponseText('HTTP 200 OK · {"items":[{"id":1,"name":"React Fiber"}]}');
    } else if (scenario === 'empty') {
      setStatus('empty');
      setResponseText('HTTP 200 OK · {"items":[]} (Empty state handled gracefully)');
    } else if (scenario === '500') {
      setStatus('error');
      setResponseText('HTTP 500 Internal Server Error · fetch() required `if (!res.ok)` check!');
    } else {
      setStatus('error');
      setResponseText('CORS Blocked: Target server missing Access-Control-Allow-Origin response header!');
    }
  };

  const simulateRace = async () => {
    setRaceLog(['Sent Req #1 ("r", 700ms)', 'Sent Req #2 ("react", 150ms)']);
    await new Promise((r) => setTimeout(r, 150));
    setRaceLog((prev) => [...prev, 'At 150ms: Req #2 resolved -> UI shows "react"']);
    await new Promise((r) => setTimeout(r, 550));
    setRaceLog((prev) => [
      ...prev,
      abortEnabled
        ? 'At 700ms: Req #1 was ABORTED via AbortController -> UI stays accurate ("react")!'
        : 'At 700ms: Stale Req #1 overwrote UI with old "r" results (RACE BUG)!',
    ]);
  };

  const reset = () => {
    setScenario('200');
    setStatus('idle');
    setResponseText('Click "Send Mock Request" to inspect response.');
    setRaceLog([]);
    setAbortEnabled(true);
  };

  return (
    <SimFrame
      meta={meta}
      onReset={reset}
      steps={[
        'Select a mock HTTP scenario (200 OK, 200 Empty, 500 Error, or CORS) and inspect the local fixture response.',
        'Run the Async Race Condition simulator with AbortController toggled ON vs OFF.',
      ]}
      expectedBehavior="Check `if (!res.ok)` on fetch, render loading/empty/error/success states, and cancel stale effect fetches with AbortController."
      incorrectBehavior="Assuming `fetch()` throws automatically on 500, or skipping cleanup cancellation in search effects."
    >
      <div className="grid gap-4 @xl:grid-cols-2">
        <div className="space-y-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div className="text-xs font-semibold">Mock REST Endpoint Inspector (Local Fixtures)</div>
          <div className="flex flex-wrap gap-1.5">
            {([
              ['200', '200 JSON'],
              ['empty', '200 Empty'],
              ['500', '500 Server Error'],
              ['cors', 'CORS Blocked'],
            ] as const).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setScenario(key)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                  scenario === key
                    ? 'bg-cyan-600 text-white'
                    : 'border border-slate-300 dark:border-slate-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={sendMockRequest}
            className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white"
          >
            Send Mock Request
          </button>
          <div className="rounded-lg bg-slate-950 p-3 font-mono text-xs text-cyan-300">
            Status: {status.toUpperCase()} · {responseText}
          </div>
        </div>

        <div className="space-y-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div className="text-xs font-semibold">Async Race Condition Simulator</div>
          <label className="flex items-center gap-2 text-xs">
            <input
              type="checkbox"
              checked={abortEnabled}
              onChange={(e) => setAbortEnabled(e.target.checked)}
            />
            Use AbortController in useEffect cleanup
          </label>
          <button
            type="button"
            onClick={simulateRace}
            className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-medium text-white"
          >
            Simulate Rapid Search (&quot;r&quot; then &quot;react&quot;)
          </button>
          <div className="min-h-24 rounded-lg bg-slate-950 p-3 font-mono text-[11px] text-slate-200">
            {raceLog.length === 0 ? (
              <span className="text-slate-500">Run race simulation to inspect timeline...</span>
            ) : (
              raceLog.map((line, i) => <div key={i}>{line}</div>)
            )}
          </div>
        </div>
      </div>
    </SimFrame>
  );
}

// 4. State Management Lab
export function AppStateManagementLabSim({ meta }: { meta: SimulationMeta }) {
  const [strategy, setStrategy] = useState<'local' | 'lifted' | 'context' | 'store' | 'server'>('local');

  const details: Record<typeof strategy, { owner: string; reRenders: string; bestFor: string }> = {
    local: {
      owner: 'Inside single component (`useState`)',
      reRenders: 'Only that single component re-renders.',
      bestFor: 'Modal open/close, input drafts, local accordions.',
    },
    lifted: {
      owner: 'Closest shared parent (`useState` + props)',
      reRenders: 'Parent and children receiving changed props.',
      bestFor: '2–3 sibling tabs or search bar + results list.',
    },
    context: {
      owner: 'Context Provider (`createContext` + `useContext`)',
      reRenders: 'Every consumer subscribed to that Context.',
      bestFor: 'Theme, locale, current session info—low-frequency updates.',
    },
    store: {
      owner: 'External Selector Store (Zustand / Redux Toolkit)',
      reRenders: 'Only components whose selected slice changed.',
      bestFor: 'Complex high-frequency client workspaces, carts, audio/canvas tools.',
    },
    server: {
      owner: 'Server Cache (TanStack Query)',
      reRenders: 'Only queries matching updated `queryKey`, with auto background revalidation.',
      bestFor: 'REST/GraphQL responses, pagination, deduplication, mutations.',
    },
  };

  return (
    <SimFrame
      meta={meta}
      onReset={() => setStrategy('local')}
      steps={[
        'Click through each state ownership tier from Local to Server Cache.',
        'Compare who owns the state, which components re-render, and when each tier becomes overkill or essential.',
      ]}
      expectedBehavior="Keep UI state local when possible, use Context for slow shared config, selector stores for busy client state, and TanStack Query for remote APIs."
      incorrectBehavior="Putting remote API loading/caching into Redux or Context manually when TanStack Query handles staleness and races cleanly."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {([
            ['local', 'Local State'],
            ['lifted', 'Lifted State'],
            ['context', 'React Context'],
            ['store', 'Zustand / RTK Store'],
            ['server', 'TanStack Query (Server State)'],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setStrategy(key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                strategy === key
                  ? 'bg-cyan-600 text-white'
                  : 'border border-slate-300 dark:border-slate-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/60 @xl:grid-cols-3">
          <div>
            <div className="font-semibold text-cyan-700 dark:text-cyan-300">State Owner</div>
            <p className="mt-1">{details[strategy].owner}</p>
          </div>
          <div>
            <div className="font-semibold text-amber-700 dark:text-amber-300">Re-render Blast Radius</div>
            <p className="mt-1">{details[strategy].reRenders}</p>
          </div>
          <div>
            <div className="font-semibold text-emerald-700 dark:text-emerald-300">Best Fit</div>
            <p className="mt-1">{details[strategy].bestFor}</p>
          </div>
        </div>
      </div>
    </SimFrame>
  );
}

// 5. Browser Storage Lab
export function AppStorageLabSim({ meta }: { meta: SimulationMeta }) {
  const [note, setNote] = useState('Remember useEffect cleanup');
  const [localVal, setLocalVal] = useState<string | null>(() => {
    try {
      return localStorage.getItem('rvl_demo_storage_note');
    } catch {
      return null;
    }
  });
  const [sessionVal, setSessionVal] = useState<string | null>(() => {
    try {
      return sessionStorage.getItem('rvl_demo_storage_note');
    } catch {
      return null;
    }
  });
  const [idbSimulated, setIdbSimulated] = useState<string | null>('Saved offline record (42KB)');
  const [memoryVal, setMemoryVal] = useState<string | null>(null);
  const [reloadStatus, setReloadStatus] = useState('Not reloaded yet');

  const saveAll = () => {
    try {
      localStorage.setItem('rvl_demo_storage_note', note);
      sessionStorage.setItem('rvl_demo_storage_note', note);
    } catch {
      // ignore sandbox errors
    }
    setLocalVal(note);
    setSessionVal(note);
    setIdbSimulated(note);
    setMemoryVal(note);
    setReloadStatus('Saved across all 4 layers.');
  };

  const simulateReload = (closeTab: boolean) => {
    setMemoryVal(null);
    if (closeTab) {
      setSessionVal(null);
      setReloadStatus('Simulated Tab Closed & Reopened: React memory & SessionStorage cleared; LocalStorage & IndexedDB survived!');
    } else {
      setReloadStatus('Simulated Same-Tab Refresh: React memory cleared; LocalStorage, SessionStorage & IndexedDB survived!');
    }
  };

  const reset = () => {
    try {
      localStorage.removeItem('rvl_demo_storage_note');
      sessionStorage.removeItem('rvl_demo_storage_note');
    } catch {
      // ignore
    }
    setLocalVal(null);
    setSessionVal(null);
    setIdbSimulated(null);
    setMemoryVal(null);
    setReloadStatus('Cleared demo storage.');
  };

  return (
    <SimFrame
      meta={meta}
      onReset={reset}
      steps={[
        'Type a value and click "Write to All Storage Layers" (writes real LocalStorage & SessionStorage plus simulated IndexedDB).',
        'Test "Simulate Page Refresh" vs "Simulate Tab Close + Reopen" to compare persistence lifespans.',
      ]}
      expectedBehavior="In-memory React state wipes on every refresh; SessionStorage survives refresh but clears on tab close; LocalStorage & IndexedDB survive restarts."
      incorrectBehavior="Putting 10MB datasets in LocalStorage (QuotaExceededError) or storing private auth secrets in LocalStorage."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
          />
          <button
            type="button"
            onClick={saveAll}
            className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-medium text-white"
          >
            Write to All Layers
          </button>
          <button
            type="button"
            onClick={() => simulateReload(false)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium dark:border-slate-700"
          >
            Simulate Refresh (F5)
          </button>
          <button
            type="button"
            onClick={() => simulateReload(true)}
            className="rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-medium text-white"
          >
            Simulate Close Tab
          </button>
        </div>

        <p className="text-xs font-medium text-cyan-700 dark:text-cyan-300">{reloadStatus}</p>

        <div className="grid gap-3 @md:grid-cols-2 @3xl:grid-cols-4">
          {[
            ['React Memory (useState)', memoryVal, 'Lost on every reload'],
            ['SessionStorage (Real)', sessionVal, 'Lost when tab closes'],
            ['LocalStorage (Real)', localVal, '~5MB sync string limit'],
            ['IndexedDB (Concept)', idbSimulated, 'Large async offline DB'],
          ].map(([title, val, noteText]) => (
            <div key={String(title)} className="rounded-xl border border-slate-200 p-3 text-xs dark:border-slate-800">
              <div className="font-semibold">{title}</div>
              <div className="mt-1 font-mono text-cyan-600 dark:text-cyan-400">
                {val ?? '(empty / cleared)'}
              </div>
              <div className="mt-1 text-[11px] text-slate-500">{noteText}</div>
            </div>
          ))}
        </div>
      </div>
    </SimFrame>
  );
}

// 6. Responsive Design Lab
export function AppResponsiveLabSim({ meta }: { meta: SimulationMeta }) {
  const [width, setWidth] = useState(375);
  const [causeOverflowBug, setCauseOverflowBug] = useState(false);

  const breakpoint =
    width < 640 ? 'Mobile (<640px · 1 col)' : width < 1024 ? 'Tablet (sm/md · 2 cols)' : 'Desktop (lg+ · 3 cols)';

  const reset = () => {
    setWidth(375);
    setCauseOverflowBug(false);
  };

  return (
    <SimFrame
      meta={meta}
      onReset={reset}
      steps={[
        'Drag the simulated viewport width slider from 340px mobile up to 1080px desktop.',
        'Toggle "Fixed-Width Card Bug" at 375px to see how hardcoded pixel widths cause horizontal overflow.',
      ]}
      expectedBehavior="Responsive grids stack smoothly on narrow viewports with zero horizontal scrollbars."
      incorrectBehavior="Fixed `width: 560px` containers overflow 375px phones and force horizontal scrolling."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 text-xs font-medium">
            Viewport Width: <span className="font-mono font-bold text-cyan-600">{width}px</span>
            <input
              type="range"
              min={320}
              max={1080}
              value={width}
              onChange={(e) => setWidth(Number(e.target.value))}
            />
          </label>
          <span className="rounded bg-slate-100 px-2 py-1 font-mono text-xs dark:bg-slate-800">
            {breakpoint}
          </span>
          <label className="flex items-center gap-1.5 text-xs">
            <input
              type="checkbox"
              checked={causeOverflowBug}
              onChange={(e) => setCauseOverflowBug(e.target.checked)}
            />
            Simulate Fixed-560px Overflow Bug
          </label>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-300 bg-slate-100 p-3 dark:border-slate-700 dark:bg-slate-950">
          <div
            style={{ width }}
            className="overflow-x-auto rounded-lg border-2 border-cyan-500/40 bg-white p-3 transition-all dark:bg-slate-900"
          >
            <div
              className={`grid gap-2 ${
                width >= 900 ? 'grid-cols-3' : width >= 600 ? 'grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  style={causeOverflowBug && n === 1 ? { width: 560 } : undefined}
                  className={`rounded-lg border p-3 text-xs ${
                    causeOverflowBug && n === 1
                      ? 'border-rose-500 bg-rose-500/10 text-rose-600 dark:text-rose-300'
                      : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/60'
                  }`}
                >
                  {causeOverflowBug && n === 1
                    ? 'Fixed 560px Card (Breaks 375px Mobile!)'
                    : `Fluid Card #${n} (w-full)`}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SimFrame>
  );
}

// 7. Auth Concept Demo
export function AppAuthConceptLabSim({ meta }: { meta: SimulationMeta }) {
  const [role, setRole] = useState<'guest' | 'viewer' | 'admin'>('viewer');
  const [spoofedClientAdmin, setSpoofedClientAdmin] = useState(false);

  const effectiveUiRole = spoofedClientAdmin ? 'admin' : role;

  const reset = () => {
    setRole('viewer');
    setSpoofedClientAdmin(false);
  };

  return (
    <SimFrame
      meta={meta}
      onReset={reset}
      steps={[
        'Switch simulated roles (`guest`, `viewer`, `admin`) to see how UI navigation adapts.',
        'Click "Spoof Client Role in DevTools" to see why hiding UI controls is UX only—real security must reject unauthorized requests on the server (`403 Forbidden`).',
      ]}
      expectedBehavior="Client route guards improve UX for legitimate users while backend APIs enforce real permissions independently."
      incorrectBehavior="Assuming that hiding an `/admin` button in React prevents anyone from calling backend endpoints."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {(['guest', 'viewer', 'admin'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                setRole(r);
                setSpoofedClientAdmin(false);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize ${
                role === r
                  ? 'bg-cyan-600 text-white'
                  : 'border border-slate-300 dark:border-slate-700'
              }`}
            >
              Server Session Role: {r}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setSpoofedClientAdmin((s) => !s)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
              spoofedClientAdmin
                ? 'bg-rose-600 text-white'
                : 'border border-rose-500/40 text-rose-600 dark:text-rose-300'
            }`}
          >
            {spoofedClientAdmin ? 'Client Spoofing Active!' : 'Simulate DevTools Client Spoof'}
          </button>
        </div>

        <div className="grid gap-3 @xl:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-4 text-xs dark:border-slate-800">
            <div className="font-semibold">Frontend React UI (Can Be Edited in DevTools)</div>
            <p className="mt-1 font-mono text-cyan-600 dark:text-cyan-400">
              UI sees role: {effectiveUiRole}
            </p>
            <div className="mt-2">
              {effectiveUiRole === 'admin' ? (
                <span className="inline-block rounded bg-amber-500/20 px-2 py-1 font-medium text-amber-800 dark:text-amber-200">
                  Admin Delete Button Visible in UI
                </span>
              ) : (
                <span className="text-slate-500">Admin Delete Button hidden by React UI guard.</span>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 p-4 text-xs dark:border-slate-800">
            <div className="font-semibold">Simulated Backend Enforcement</div>
            <p className="mt-1 font-mono">
              Server verifies real session token:{' '}
              {role === 'admin' ? (
                <span className="text-emerald-600 dark:text-emerald-400">200 OK (Allowed)</span>
              ) : (
                <span className="text-rose-600 dark:text-rose-400">
                  403 Forbidden (Blocked even if client spoofed UI!)
                </span>
              )}
            </p>
          </div>
        </div>
      </div>
    </SimFrame>
  );
}
