import {
  Suspense,
  memo,
  use,
  useActionState,
  useDebugValue,
  useDeferredValue,
  useEffect,
  useInsertionEffect,
  useOptimistic,
  useState,
  useSyncExternalStore,
  useTransition,
} from 'react';
import { useFormStatus } from 'react-dom';
import type { SimulationMeta } from '@/types';
import { HookLabWrapper } from './HookLabWrapper';

// 11. useTransition Lab
const TRANSITION_ITEMS = Array.from({ length: 1200 }, (_, i) => `Component Pattern #${i + 1}`);

export function HookUseTransitionSim({ meta }: { meta: SimulationMeta }) {
  const [tab, setTab] = useState<'overview' | 'heavy' | 'notes'>('overview');
  const [isPending, startTransition] = useTransition();

  const switchTab = (next: 'overview' | 'heavy' | 'notes') => {
    startTransition(() => {
      setTab(next);
    });
  };

  return (
    <HookLabWrapper
      meta={meta}
      onReset={() => setTab('overview')}
      steps={[
        'Click "Heavy List (1,200 rows)" and then rapidly click "Notes" to experience interruptible transition priority.',
        'Observe `isPending` surface transition feedback while keeping buttons responsive.',
      ]}
      expectedBehavior="startTransition keeps urgent user clicks responsive while rendering heavy subtrees interruptibly."
      incorrectBehavior="Wrapping controlled `<input>` value state inside startTransition makes typing laggy."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {(['overview', 'heavy', 'notes'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => switchTab(t)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize ${
                tab === t
                  ? 'bg-cyan-600 text-white'
                  : 'border border-slate-300 dark:border-slate-700'
              }`}
            >
              {t === 'heavy' ? 'Heavy List (1,200 rows)' : t}
            </button>
          ))}
          {isPending && (
            <span className="font-mono text-xs text-amber-600 dark:text-amber-400">
              isPending: true...
            </span>
          )}
        </div>

        <div className="max-h-48 overflow-y-auto rounded-xl border border-slate-200 p-3 text-xs dark:border-slate-800">
          {tab === 'overview' && <p>Overview tab renders instantaneously.</p>}
          {tab === 'notes' && <p>Notes tab renders instantaneously—even if clicked mid-transition!</p>}
          {tab === 'heavy' && (
            <div className="grid grid-cols-2 gap-1 @md:grid-cols-3">
              {TRANSITION_ITEMS.map((item) => (
                <div key={item} className="rounded bg-slate-100 px-2 py-1 dark:bg-slate-800">
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </HookLabWrapper>
  );
}

// 12. useDeferredValue Lab
const DeferredList = memo(function DeferredList({ query }: { query: string }) {
  const matches = TRANSITION_ITEMS.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 60);

  return (
    <div className="grid max-h-44 grid-cols-2 gap-1 overflow-y-auto @md:grid-cols-3">
      {matches.map((item) => (
        <div key={item} className="rounded bg-slate-100 px-2 py-1 text-xs dark:bg-slate-800">
          {item}
        </div>
      ))}
    </div>
  );
});

export function HookUseDeferredValueSim({ meta }: { meta: SimulationMeta }) {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const isStale = query !== deferredQuery;

  return (
    <HookLabWrapper
      meta={meta}
      onReset={() => setQuery('')}
      steps={[
        'Type quickly into the search input.',
        'Watch the input display `query` instantaneously while `deferredQuery` catches up in the memoized results list.',
      ]}
      expectedBehavior="Typing remains 100% immediate while React defers rendering the heavy `React.memo` list."
      incorrectBehavior="Passing `deferredQuery` to an un-memoized child or assuming useDeferredValue debounces network calls."
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type e.g. 104..."
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
          />
          <span className="font-mono text-xs text-slate-500">
            query=&ldquo;{query}&rdquo; | deferred=&ldquo;{deferredQuery}&rdquo;{' '}
            {isStale && <span className="text-amber-500">(Updating...)</span>}
          </span>
        </div>
        <div className={isStale ? 'opacity-60 transition-opacity' : ''}>
          <DeferredList query={deferredQuery} />
        </div>
      </div>
    </HookLabWrapper>
  );
}

// 13. useActionState Lab
type ActionResult = { status: 'idle' | 'ok' | 'error'; message: string };

async function saveTitleAction(
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const title = String(formData.get('title') ?? '').trim();
  await new Promise((r) => setTimeout(r, 450));
  if (title.length < 3) {
    return { status: 'error', message: 'Title must be at least 3 characters.' };
  }
  return { status: 'ok', message: `Saved "${title}" via React 19 useActionState!` };
}

export function HookUseActionStateSim({ meta }: { meta: SimulationMeta }) {
  const [state, formAction, isPending] = useActionState<ActionResult, FormData>(saveTitleAction, {
    status: 'idle',
    message: 'Enter a title (try < 3 chars for validation error).',
  });

  return (
    <HookLabWrapper
      meta={meta}
      onReset={() => {}}
      steps={[
        'Submit fewer than 3 characters to observe `useActionState` return validation error state.',
        'Submit 3+ characters to watch `isPending` toggle automatically and display success.',
      ]}
      expectedBehavior="useActionState handles async pending tracking and returned state cleanly without manual try/catch/isLoading boilerplate."
      incorrectBehavior="Reading `formData` from the first argument—the signature is `(prevState, formData)`."
    >
      <form action={formAction} className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <input
            name="title"
            type="text"
            defaultValue="React Lab"
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
          />
          <button
            type="submit"
            disabled={isPending}
            className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-medium text-white disabled:opacity-50"
          >
            {isPending ? 'Saving...' : 'Submit Action'}
          </button>
        </div>
        <p
          className={`text-xs font-medium ${
            state.status === 'error'
              ? 'text-rose-600 dark:text-rose-400'
              : state.status === 'ok'
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-slate-500'
          }`}
        >
          {state.message}
        </p>
      </form>
    </HookLabWrapper>
  );
}

// 14. useOptimistic Lab
export function HookUseOptimisticSim({ meta }: { meta: SimulationMeta }) {
  const [likes, setLikes] = useState(42);
  const [shouldFail, setShouldFail] = useState(false);
  const [feedback, setFeedback] = useState('Click Like to test optimistic UI.');
  const [optimisticLikes, addOptimisticLike] = useOptimistic(likes, (curr, delta: number) => curr + delta);
  const [isPending, startTransition] = useTransition();

  const handleLike = () => {
    startTransition(async () => {
      addOptimisticLike(1);
      setFeedback('Optimistic UI updated immediately (+1) while waiting for server...');
      await new Promise((r) => setTimeout(r, 650));
      if (shouldFail) {
        setFeedback('Simulated server failure -> React rolled optimistic count back to committed state!');
      } else {
        setLikes((l) => l + 1);
        setFeedback('Server confirmed! Optimistic count committed.');
      }
    });
  };

  const reset = () => {
    setLikes(42);
    setShouldFail(false);
    setFeedback('Click Like to test optimistic UI.');
  };

  return (
    <HookLabWrapper
      meta={meta}
      onReset={reset}
      steps={[
        'Click "Like (+1)" with Server Success selected—count jumps immediately and commits.',
        'Toggle "Simulate Server Failure" and click Like—watch the count jump +1 immediately, then automatically roll back!',
      ]}
      expectedBehavior="useOptimistic renders instantaneous feedback during async transitions and reconciles or rolls back cleanly when done."
      incorrectBehavior="Calling `addOptimisticLike` outside an active transition/action."
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={isPending}
            onClick={handleLike}
            className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-medium text-white disabled:opacity-60"
          >
            ♥ Like ({optimisticLikes}) {isPending ? '· Syncing...' : ''}
          </button>
          <label className="flex items-center gap-1.5 text-xs font-medium">
            <input
              type="checkbox"
              checked={shouldFail}
              onChange={(e) => setShouldFail(e.target.checked)}
            />
            Simulate Server Failure (Test Rollback)
          </label>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-300">
          Committed state: <span className="font-mono font-bold">{likes}</span> · {feedback}
        </p>
      </div>
    </HookLabWrapper>
  );
}

// 15. useSyncExternalStore Lab
const externalClockStore = {
  count: 100,
  listeners: new Set<() => void>(),
  subscribe(listener: () => void) {
    externalClockStore.listeners.add(listener);
    return () => externalClockStore.listeners.delete(listener);
  },
  getSnapshot() {
    return externalClockStore.count;
  },
  bump() {
    externalClockStore.count += 1;
    externalClockStore.listeners.forEach((l) => l());
  },
  reset() {
    externalClockStore.count = 100;
    externalClockStore.listeners.forEach((l) => l());
  },
};

export function HookUseSyncExternalStoreSim({ meta }: { meta: SimulationMeta }) {
  const value = useSyncExternalStore(
    externalClockStore.subscribe,
    externalClockStore.getSnapshot,
    externalClockStore.getSnapshot
  );

  return (
    <HookLabWrapper
      meta={meta}
      onReset={() => externalClockStore.reset()}
      steps={[
        'Click "Mutate External Store" to update a plain JavaScript object completely outside React.',
        'Watch `useSyncExternalStore` safely notify React and re-render with zero concurrent tearing.',
      ]}
      expectedBehavior="External store mutations notify subscribed components synchronously and safely."
      incorrectBehavior="Returning a brand-new object `{ value }` inside `getSnapshot` causes infinite re-render errors."
    >
      <div className="flex flex-wrap items-center gap-3">
        <div className="rounded-xl bg-slate-100 px-3 py-2 font-mono text-sm font-bold dark:bg-slate-800">
          External Store Snapshot: {value}
        </div>
        <button
          type="button"
          onClick={() => externalClockStore.bump()}
          className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-medium text-white"
        >
          Mutate External Store (+1)
        </button>
      </div>
    </HookLabWrapper>
  );
}

// 16. useInsertionEffect Lab
export function HookUseInsertionEffectSim({ meta }: { meta: SimulationMeta }) {
  const [accent, setAccent] = useState<'cyan' | 'violet'>('cyan');
  const [order, setOrder] = useState<string[]>([]);

  useInsertionEffect(() => {
    setOrder(['1. useInsertionEffect (CSS-in-JS <style> injected BEFORE layout!)']);
  }, [accent]);

  useEffect(() => {
    setOrder((prev) => [...prev, '3. useEffect (Runs AFTER browser paint)']);
  }, [accent]);

  return (
    <HookLabWrapper
      meta={meta}
      onReset={() => setAccent('cyan')}
      steps={[
        'Toggle the dynamic style rule to inspect execution order.',
        'Notice `useInsertionEffect` runs before DOM layout reads (`useLayoutEffect`) and before `useEffect`.',
      ]}
      expectedBehavior="CSS-in-JS libraries inject styles in useInsertionEffect so layout measurements read final computed styles."
      incorrectBehavior="Using useInsertionEffect in normal app components or trying to call setState synchronously to render UI."
    >
      <div className="space-y-3">
        <button
          type="button"
          onClick={() => setAccent((a) => (a === 'cyan' ? 'violet' : 'cyan'))}
          className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-medium text-white"
        >
          Switch Injected Style ({accent})
        </button>
        <div className="rounded-xl bg-slate-950 p-3 font-mono text-xs text-cyan-300">
          {order.map((line, i) => (
            <div key={i}>{line}</div>
          ))}
          <div className="text-slate-400">2. (useLayoutEffect runs between #1 and #3)</div>
        </div>
      </div>
    </HookLabWrapper>
  );
}

// 17. useDebugValue Lab
function useConnectionLabel(latencyMs: number) {
  const status = latencyMs < 80 ? 'Fast' : latencyMs < 200 ? 'Moderate' : 'Slow';
  useDebugValue({ status, latencyMs }, (val) => `${val.status} (${val.latencyMs}ms)`);
  return { status, latencyMs };
}

export function HookUseDebugValueSim({ meta }: { meta: SimulationMeta }) {
  const [latency, setLatency] = useState(42);
  const info = useConnectionLabel(latency);

  return (
    <HookLabWrapper
      meta={meta}
      onReset={() => setLatency(42)}
      steps={[
        'Adjust simulated latency to watch the formatted label that `useDebugValue` surfaces in React DevTools.',
      ]}
      expectedBehavior="React DevTools Components tab displays ConnectionLabel: 'Fast (42ms)' without extra runtime UI cost."
      incorrectBehavior="Doing expensive formatting without passing the lazy formatter second argument `(v) => ...`."
    >
      <div className="flex flex-wrap items-center gap-3">
        {[42, 140, 320].map((ms) => (
          <button
            key={ms}
            type="button"
            onClick={() => setLatency(ms)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
              latency === ms
                ? 'bg-cyan-600 text-white'
                : 'border border-slate-300 dark:border-slate-700'
            }`}
          >
            {ms} ms
          </button>
        ))}
        <span className="rounded-lg bg-slate-950 px-3 py-1.5 font-mono text-xs text-cyan-300">
          DevTools Preview: &ldquo;{info.status} ({info.latencyMs}ms)&rdquo;
        </span>
      </div>
    </HookLabWrapper>
  );
}

// 18. useFormStatus Lab
function NestedFormSubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-medium text-white disabled:opacity-50"
    >
      {pending ? 'Parent Form Submitting...' : 'Submit Nested Button'}
    </button>
  );
}

export function HookUseFormStatusSim({ meta }: { meta: SimulationMeta }) {
  const [result, setResult] = useState('Ready to submit.');

  async function submitAction(formData: FormData) {
    const note = String(formData.get('note') ?? '');
    await new Promise((r) => setTimeout(r, 600));
    setResult(`Submitted "${note}" — NestedSubmitButton read pending=true automatically!`);
  }

  return (
    <HookLabWrapper
      meta={meta}
      onReset={() => setResult('Ready to submit.')}
      steps={[
        'Click Submit to watch `<NestedFormSubmitButton />` read `pending` from its parent `<form>` via `useFormStatus()` (`react-dom`).',
      ]}
      expectedBehavior="Child buttons inside `<form action={...}>` read `pending` automatically with zero props."
      incorrectBehavior="Calling `useFormStatus()` inside the same component that renders `<form>` always returns `pending: false`."
    >
      <form action={submitAction} className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <input
            name="note"
            defaultValue="React 19 form status"
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
          />
          <NestedFormSubmitButton />
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-300">{result}</p>
      </form>
    </HookLabWrapper>
  );
}

// 19. React use() API Lab
function AsyncTipReader({ tipPromise }: { tipPromise: Promise<string> }) {
  const tip = use(tipPromise);
  return (
    <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-800 dark:text-emerald-200">
      Resolved via <code>use(promise)</code>: {tip}
    </div>
  );
}

export function ApiUseSim({ meta }: { meta: SimulationMeta }) {
  const [promise, setPromise] = useState<Promise<string> | null>(null);

  const loadTip = () => {
    setPromise(
      new Promise((resolve) =>
        setTimeout(() => resolve('Cache or hoist Promises outside the suspending child!'), 600)
      )
    );
  };

  return (
    <HookLabWrapper
      meta={meta}
      onReset={() => setPromise(null)}
      steps={[
        'Click "Create & Pass Cached Promise" to pass a stable Promise into `<AsyncTipReader />`.',
        'Observe `<Suspense fallback>` show cleanly until `use(tipPromise)` unwraps the resolved string.',
      ]}
      expectedBehavior="use() suspends cleanly to the nearest <Suspense> boundary and resolves once when given a parent-cached Promise."
      incorrectBehavior="Calling `use(fetch(...))` directly inside the child render creates a brand-new Promise on every render and loops infinitely."
    >
      <div className="space-y-3">
        <button
          type="button"
          onClick={loadTip}
          className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-medium text-white"
        >
          Create &amp; Pass Cached Promise
        </button>
        {promise ? (
          <Suspense
            fallback={
              <div className="rounded-lg border border-slate-200 p-3 text-xs text-cyan-600 dark:border-slate-800">
                Suspense Fallback: Resolving Promise...
              </div>
            }
          >
            <AsyncTipReader tipPromise={promise} />
          </Suspense>
        ) : (
          <div className="text-xs text-slate-500">Click the button above to suspend on a Promise.</div>
        )}
      </div>
    </HookLabWrapper>
  );
}

// 20. Custom Hooks Lab
function useDebounceDemo<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(id);
  }, [value, delayMs]);
  return debounced;
}

function SearchCard({ title }: { title: string }) {
  const [text, setText] = useState('');
  const debounced = useDebounceDemo(text, 350);

  return (
    <div className="rounded-xl border border-slate-200 p-3 text-xs dark:border-slate-800">
      <div className="font-semibold">{title}</div>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type independently..."
        className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
      />
      <div className="mt-2 font-mono text-[11px] text-slate-500">
        Immediate: &ldquo;{text}&rdquo; · Debounced: &ldquo;{debounced}&rdquo;
      </div>
    </div>
  );
}

export function HookCustomHooksSim({ meta }: { meta: SimulationMeta }) {
  const [resetKey, setResetKey] = useState(0);

  return (
    <HookLabWrapper
      meta={meta}
      onReset={() => setResetKey((k) => k + 1)}
      steps={[
        'Type into Search Card A and Search Card B.',
        'Notice both share the exact same `useDebounceDemo` custom hook logic while maintaining 100% isolated state!',
      ]}
      expectedBehavior="Custom hooks share stateful logic cleanly across components while keeping every instance’s state independent."
      incorrectBehavior="Assuming two callers of a custom hook share the same value (use Context or Zustand for shared state)."
    >
      <div key={resetKey} className="grid gap-3 @xl:grid-cols-2">
        <SearchCard title="Caller A (useDebounce)" />
        <SearchCard title="Caller B (useDebounce)" />
      </div>
    </HookLabWrapper>
  );
}
