import React, {
  createContext,
  memo,
  useCallback,
  useContext,
  useEffect,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react';
import type { SimulationMeta } from '@/types';
import { HookLabWrapper } from './HookLabWrapper';

// 1. useState Lab
export function HookUseStateSim({ meta }: { meta: SimulationMeta }) {
  const [count, setCount] = useState(0);
  const [label, setLabel] = useState('Draft');
  const [history, setHistory] = useState<string[]>([]);
  const renders = useRef(0);
  renders.current += 1;

  const batchedUpdate = () => {
    setCount((c) => c + 1);
    setLabel((prev) => (prev === 'Draft' ? 'Saved' : 'Draft'));
    setHistory((prev) => [
      `Batched setCount(c => c + 1) + setLabel(...) -> 1 unified render!`,
      ...prev.slice(0, 4),
    ]);
  };

  const reset = () => {
    setCount(0);
    setLabel('Draft');
    setHistory([]);
  };

  return (
    <HookLabWrapper
      meta={meta}
      onReset={reset}
      steps={[
        'Click "Batch State Updates" to call 3 setters in one handler and observe React render only once.',
        'Compare snapshot `setCount(count + 1)` vs updater `setCount(c => c + 1)`.',
      ]}
      expectedBehavior="Multiple useState updates in the same handler batch into a single render commit."
      incorrectBehavior="Reading `count` on the line right after `setCount` still shows the previous render snapshot."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="rounded-xl bg-slate-100 px-4 py-2.5 text-sm dark:bg-slate-800">
            Count: <span className="font-mono font-bold text-cyan-600 dark:text-cyan-400">{count}</span>
          </div>
          <div className="rounded-xl bg-slate-100 px-4 py-2.5 text-sm dark:bg-slate-800">
            Label: <span className="font-mono font-bold">{label}</span>
          </div>
          <div className="rounded-xl bg-slate-100 px-4 py-2.5 text-sm dark:bg-slate-800">
            Render Count: <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">{renders.current}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={batchedUpdate}
            className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-medium text-white"
          >
            Batch 3 Setters (1 Render)
          </button>
          <button
            type="button"
            onClick={() => {
              setCount((c) => c + 1);
              setCount((c) => c + 1);
              setHistory((h) => ['Functional +2 applied cleanly', ...h.slice(0, 4)]);
            }}
            className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white"
          >
            Functional +2
          </button>
        </div>
        {history.length > 0 && (
          <div className="rounded-lg bg-slate-950 p-3 font-mono text-xs text-cyan-300">
            {history.map((h, i) => (
              <div key={i}>{h}</div>
            ))}
          </div>
        )}
      </div>
    </HookLabWrapper>
  );
}

// 2. useEffect Lab
export function HookUseEffectSim({ meta }: { meta: SimulationMeta }) {
  const [topic, setTopic] = useState<'react' | 'hooks' | 'routing'>('react');
  const [pulseCount, setPulseCount] = useState(0);
  const [savedReader, setSavedReader] = useState<() => string>(() => () => "react");
  const [strictNote, setStrictNote] = useState(true);
  const [log, setLog] = useState<string[]>([]);

  useEffect(() => {
    setLog((prev) => [`Setup effect for topic="${topic}"`, ...prev.slice(0, 6)]);
    return () => {
      setLog((prev) => [`Cleanup previous topic="${topic}"`, ...prev.slice(0, 6)]);
    };
  }, [topic]);

  const reset = () => {
    setTopic('react');
    setPulseCount(0);
    setStrictNote(true);
    setSavedReader(() => () => "react");
    setLog([]);
  };

  return (
    <HookLabWrapper
      meta={meta}
      onReset={reset}
      steps={[
        'Switch `topic` to trigger cleanup of the old dependency before running the new effect setup.',
        'Click "Unrelated State Update" (`pulseCount`) and notice the `[topic]` effect does NOT re-run.',
      ]}
      expectedBehavior="useEffect runs only when dependencies in `[topic]` change, running cleanup before the next setup."
      incorrectBehavior="Omitting the dependency array runs the effect after every unrelated state render."
    >
      <div className="grid gap-4 @xl:grid-cols-2">
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {(['react', 'hooks', 'routing'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTopic(t)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                  topic === t
                    ? 'bg-cyan-600 text-white'
                    : 'border border-slate-300 dark:border-slate-700'
                }`}
              >
                Topic: {t}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPulseCount((p) => p + 1)}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium dark:border-slate-700"
            >
              Unrelated State ({pulseCount})
            </button>
            <button
              type="button"
              onClick={() => setStrictNote((s) => !s)}
              className="rounded-lg bg-amber-500/15 px-2.5 py-1.5 text-xs font-medium text-amber-700 dark:text-amber-300"
            >
              StrictMode Info: {strictNote ? 'Shown' : 'Hidden'}
            </button>
          </div>
          <div className="space-y-2 rounded-xl border border-indigo-400/50 p-3 text-sm">
            <strong>Stale closure</strong>
            <p>Save a callback, then change topic. The saved function still reads the topic from its original render.</p>
            <button className="lab-choice" onClick={() => setSavedReader(() => () => topic)}>Save callback</button>
            <p role="status">Saved callback reads <b>{savedReader()}</b> · Current topic <b>{topic}</b></p>
          </div>
          {strictNote && (
            <p className="rounded-lg bg-amber-50 p-2.5 text-xs text-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
              In React development StrictMode, mount effects intentionally run Setup -&gt; Cleanup -&gt; Setup once so missing cleanups become visible immediately.
            </p>
          )}
        </div>

        <div className="rounded-xl bg-slate-950 p-3 font-mono text-xs text-slate-200">
          <div className="mb-1.5 text-slate-400">Effect Execution Log:</div>
          {log.map((l, i) => (
            <div key={i}>{l}</div>
          ))}
        </div>
      </div>
    </HookLabWrapper>
  );
}

// 3. useRef Lab
export function HookUseRefSim({ meta }: { meta: SimulationMeta }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const silentCounterRef = useRef(0);
  const [renders, setRenders] = useState(1);
  const [revealedRef, setRevealedRef] = useState<number | null>(null);

  const incrementSilentRef = () => {
    silentCounterRef.current += 1;
  };

  const reset = () => {
    silentCounterRef.current = 0;
    setRenders(1);
    setRevealedRef(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <HookLabWrapper
      meta={meta}
      onReset={reset}
      steps={[
        'Click "Focus Input via ref" to focus the real DOM <input> directly.',
        'Click "Increment ref.current (+1)" three times—notice Renders stays constant because useRef never triggers re-renders.',
        'Click "Force Render & Inspect" to confirm silentCounterRef.current persisted across renders.',
      ]}
      expectedBehavior="useRef focuses DOM elements directly and persists `.current` across renders without causing re-renders."
      incorrectBehavior="Putting UI-displayed counters into useRef expecting the screen to update automatically."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            placeholder="Target DOM input..."
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
          <button
            type="button"
            onClick={() => inputRef.current?.focus()}
            className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-medium text-white"
          >
            Focus Input via ref
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={incrementSilentRef}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium dark:border-slate-700"
          >
            Increment ref.current (+1 silently)
          </button>
          <button
            type="button"
            onClick={() => {
              setRevealedRef(silentCounterRef.current);
              setRenders((r) => r + 1);
            }}
            className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white"
          >
            Re-render &amp; Read ref.current
          </button>
          <span className="font-mono text-xs text-slate-600 dark:text-slate-300">
            Renders: {renders} · Last read ref.current: {revealedRef ?? '(not read yet)'}
          </span>
        </div>
      </div>
    </HookLabWrapper>
  );
}

// 4. useContext Lab
const DemoThemeContext = createContext<{ accent: string; density: 'compact' | 'cozy' } | null>(
  null
);

function DeepThemedCard() {
  const ctx = useContext(DemoThemeContext);
  if (!ctx) return null;
  return (
    <div
      className={`rounded-xl border transition ${
        ctx.density === 'compact' ? 'p-2.5' : 'p-5'
      } ${
        ctx.accent === 'cyan'
          ? 'border-cyan-500/40 bg-cyan-500/10'
          : ctx.accent === 'emerald'
            ? 'border-emerald-500/40 bg-emerald-500/10'
            : 'border-amber-500/40 bg-amber-500/10'
      }`}
    >
      <div className="text-xs font-semibold">Deep Consumer Card (3 levels down, 0 props passed!)</div>
      <div className="mt-1 font-mono text-xs">
        accent=&ldquo;{ctx.accent}&rdquo; · density=&ldquo;{ctx.density}&rdquo;
      </div>
    </div>
  );
}

function MiddleLayoutShell() {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 p-3 dark:border-slate-700">
      <div className="mb-2 text-[11px] text-slate-500">
        MiddleLayoutShell (receives zero theme props)
      </div>
      <DeepThemedCard />
    </div>
  );
}

export function HookUseContextSim({ meta }: { meta: SimulationMeta }) {
  const [accent, setAccent] = useState<'cyan' | 'emerald' | 'amber'>('cyan');
  const [density, setDensity] = useState<'compact' | 'cozy'>('cozy');

  const value = useMemo(() => ({ accent, density }), [accent, density]);
  const reset = () => {
    setAccent('cyan');
    setDensity('cozy');
  };

  return (
    <HookLabWrapper
      meta={meta}
      onReset={reset}
      steps={[
        'Change `accent` or `density` in the Context Provider above.',
        'Observe DeepThemedCard update immediately through MiddleLayoutShell without passing any props down.',
      ]}
      expectedBehavior="useContext delivers shared Provider values across arbitrary tree depth cleanly."
      incorrectBehavior="Using Context outside its Provider yields default/undefined, or passing un-memoized Provider objects wakes consumers unnecessarily."
    >
      <DemoThemeContext.Provider value={value}>
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(['cyan', 'emerald', 'amber'] as const).map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setAccent(a)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize ${
                  accent === a
                    ? 'bg-cyan-600 text-white'
                    : 'border border-slate-300 dark:border-slate-700'
                }`}
              >
                Accent: {a}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setDensity((d) => (d === 'compact' ? 'cozy' : 'compact'))}
              className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-white dark:bg-slate-700"
            >
              Density: {density}
            </button>
          </div>
          <MiddleLayoutShell />
        </div>
      </DemoThemeContext.Provider>
    </HookLabWrapper>
  );
}

// 5. useReducer Lab
type CartState = { items: number; coupon: boolean; status: 'editing' | 'submitted' };
type CartAction =
  | { type: 'ADD_ITEM' }
  | { type: 'TOGGLE_COUPON' }
  | { type: 'SUBMIT' }
  | { type: 'RESET' };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM':
      return { ...state, items: state.items + 1, status: 'editing' };
    case 'TOGGLE_COUPON':
      return { ...state, coupon: !state.coupon };
    case 'SUBMIT':
      return { ...state, status: 'submitted' };
    case 'RESET':
      return { items: 1, coupon: false, status: 'editing' };
  }
}

export function HookUseReducerSim({ meta }: { meta: SimulationMeta }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: 1,
    coupon: false,
    status: 'editing',
  });
  const [lastAction, setLastAction] = useState<string>('NONE');

  const send = (action: CartAction) => {
    setLastAction(action.type);
    dispatch(action);
  };

  return (
    <HookLabWrapper
      meta={meta}
      onReset={() => send({ type: 'RESET' })}
      steps={[
        'Dispatch typed actions (`ADD_ITEM`, `TOGGLE_COUPON`, `SUBMIT`).',
        'Observe the pure reducer compute the next immutable state from `(prevState, action)`.',
      ]}
      expectedBehavior="All interdependent state fields update atomically in one pure reducer transition."
      incorrectBehavior="Mutating `state.items += 1` inside a reducer and returning the same `state` reference breaks React change detection."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => send({ type: 'ADD_ITEM' })}
            className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-medium text-white"
          >
            dispatch(ADD_ITEM)
          </button>
          <button
            type="button"
            onClick={() => send({ type: 'TOGGLE_COUPON' })}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium dark:border-slate-700"
          >
            dispatch(TOGGLE_COUPON)
          </button>
          <button
            type="button"
            onClick={() => send({ type: 'SUBMIT' })}
            className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white"
          >
            dispatch(SUBMIT)
          </button>
        </div>
        <div className="rounded-xl bg-slate-950 p-3 font-mono text-xs text-slate-200">
          <div>Last Action: {lastAction}</div>
          <div className="mt-1 text-cyan-300">Next State: {JSON.stringify(state)}</div>
        </div>
      </div>
    </HookLabWrapper>
  );
}

// 6. useMemo Lab
function heavyFilterCalc(limit: number): { total: number; durationMs: number } {
  const start = performance.now();
  let total = 0;
  for (let i = 0; i < limit * 25000; i += 1) {
    total += (i % 7) - 3;
  }
  return { total, durationMs: Number((performance.now() - start).toFixed(2)) };
}

export function HookUseMemoSim({ meta }: { meta: SimulationMeta }) {
  const [workload, setWorkload] = useState(8);
  const [unrelatedCounter, setUnrelatedCounter] = useState(0);
  const [useMemoEnabled, setUseMemoEnabled] = useState(true);

  const memoResult = useMemo(() => heavyFilterCalc(workload), [workload]);
  const activeResult = useMemoEnabled ? memoResult : heavyFilterCalc(workload);

  const reset = () => {
    setWorkload(8);
    setUnrelatedCounter(0);
    setUseMemoEnabled(true);
  };

  return (
    <HookLabWrapper
      meta={meta}
      onReset={reset}
      steps={[
        'Click "Trigger Unrelated Render" with `useMemo` ON vs OFF and watch the real `performance.now()` computation duration.',
        'Notice that `useMemo` still lets this component re-render—it specifically skips re-running the expensive loop when `workload` did not change.',
      ]}
      expectedBehavior="useMemo caches the heavy calculation when `unrelatedCounter` changes, skipping wasted CPU work."
      incorrectBehavior="Wrapping trivial math in useMemo everywhere or thinking useMemo stops the component itself from re-rendering."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setUseMemoEnabled((m) => !m)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium text-white ${
              useMemoEnabled ? 'bg-emerald-600' : 'bg-rose-600'
            }`}
          >
            useMemo: {useMemoEnabled ? 'ON (Cached)' : 'OFF (Recomputes Every Render)'}
          </button>
          <button
            type="button"
            onClick={() => setUnrelatedCounter((c) => c + 1)}
            className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-medium text-white"
          >
            Trigger Unrelated Render ({unrelatedCounter})
          </button>
          <button
            type="button"
            onClick={() => setWorkload((w) => (w === 8 ? 14 : 8))}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium dark:border-slate-700"
          >
            Change Dependency (workload={workload})
          </button>
        </div>

        <div className="grid gap-3 @md:grid-cols-2">
          <div className="rounded-xl bg-slate-100 p-3 text-xs dark:bg-slate-800">
            <div className="text-slate-500">Computed Result</div>
            <div className="font-mono text-base font-bold">{activeResult.total}</div>
          </div>
          <div className="rounded-xl bg-slate-100 p-3 text-xs dark:bg-slate-800">
            <div className="text-slate-500">Calculation Time Measured</div>
            <div className="font-mono text-base font-bold text-cyan-600 dark:text-cyan-400">
              {useMemoEnabled && unrelatedCounter > 0
                ? `${activeResult.durationMs} ms (cached from last workload change)`
                : `${activeResult.durationMs} ms (ran on this render)`}
            </div>
          </div>
        </div>
      </div>
    </HookLabWrapper>
  );
}

// 7. useCallback Lab
const MemoChildButton = memo(function MemoChildButton({
  onPing,
  label,
}: {
  onPing: () => void;
  label: string;
}) {
  const renders = useRef(0);
  renders.current += 1;
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-200 p-3 text-xs dark:border-slate-800">
      <span>
        {label} · Child Renders:{' '}
        <strong className="font-mono text-cyan-600 dark:text-cyan-400">{renders.current}</strong>
      </span>
      <button
        type="button"
        onClick={onPing}
        className="rounded bg-cyan-600 px-2.5 py-1 font-medium text-white"
      >
        Ping
      </button>
    </div>
  );
});

export function HookUseCallbackSim({ meta }: { meta: SimulationMeta }) {
  const [parentTicks, setParentTicks] = useState(0);
  const [pings, setPings] = useState(0);

  const stablePing = useCallback(() => {
    setPings((p) => p + 1);
  }, []);

  const unstablePing = () => {
    setPings((p) => p + 1);
  };

  const reset = () => {
    setParentTicks(0);
    setPings(0);
  };

  return (
    <HookLabWrapper
      meta={meta}
      onReset={reset}
      steps={[
        'Click "Re-render Parent" multiple times.',
        'Compare the Child Render count on the `useCallback` + `React.memo` child vs the inline function child.',
      ]}
      expectedBehavior="Combining `useCallback` with a `React.memo` child keeps function identity identical so the memoized child skips unnecessary re-renders."
      incorrectBehavior="Using `useCallback` without `React.memo` on the child still re-renders the child every time the parent renders."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setParentTicks((t) => t + 1)}
            className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-medium text-white"
          >
            Re-render Parent ({parentTicks})
          </button>
          <span className="font-mono text-xs text-slate-500">Total Pings: {pings}</span>
        </div>

        <div className="grid gap-3 @xl:grid-cols-2">
          <MemoChildButton onPing={stablePing} label="React.memo + useCallback" />
          <MemoChildButton onPing={unstablePing} label="React.memo + Inline () => {}" />
        </div>
      </div>
    </HookLabWrapper>
  );
}

// 8. useId Lab
function AccessibleField({ label }: { label: string }) {
  const id = useId();
  return (
    <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
      <label htmlFor={id} className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
        {label} (generated id: <span className="font-mono text-cyan-600 dark:text-cyan-400">{id}</span>)
      </label>
      <input
        id={id}
        aria-describedby={`${id}-hint`}
        type="text"
        placeholder={`Click label above to focus ${label}...`}
        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
      />
      <p id={`${id}-hint`} className="mt-1 text-[11px] text-slate-500">
        aria-describedby=&quot;{id}-hint&quot;
      </p>
    </div>
  );
}

export function HookUseIdSim({ meta }: { meta: SimulationMeta }) {
  const [count, setCount] = useState(2);

  return (
    <HookLabWrapper
      meta={meta}
      onReset={() => setCount(2)}
      steps={[
        'Inspect the unique deterministic IDs generated for each `<AccessibleField />` instance.',
        'Click the second label text—focus lands accurately on the second input, never colliding with the first.',
      ]}
      expectedBehavior="Each reusable component instance receives a unique, SSR-consistent ID for accessible HTML wiring."
      incorrectBehavior="Using `useId()` as a `.map()` list `key` prop (keys must come from stable data IDs)."
    >
      <div className="space-y-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setCount((c) => Math.min(4, c + 1))}
            className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-medium text-white"
          >
            Add Field Instance
          </button>
        </div>
        <div className="grid gap-3 @xl:grid-cols-2">
          {Array.from({ length: count }).map((_, idx) => (
            <AccessibleField key={idx} label={`Field #${idx + 1}`} />
          ))}
        </div>
      </div>
    </HookLabWrapper>
  );
}

// 9. useLayoutEffect Lab
export function HookUseLayoutEffectSim({ meta }: { meta: SimulationMeta }) {
  const [mode, setMode] = useState<'useLayoutEffect' | 'useEffect'>('useLayoutEffect');
  const [boxWidth, setBoxWidth] = useState(140);
  const [measuredWidth, setMeasuredWidth] = useState(140);
  const boxRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (mode === 'useLayoutEffect' && boxRef.current) {
      setMeasuredWidth(boxRef.current.getBoundingClientRect().width);
    }
  }, [boxWidth, mode]);

  useEffect(() => {
    if (mode === 'useEffect' && boxRef.current) {
      const id = setTimeout(() => {
        if (boxRef.current) setMeasuredWidth(boxRef.current.getBoundingClientRect().width);
      }, 260);
      return () => clearTimeout(id);
    }
  }, [boxWidth, mode]);

  const reset = () => {
    setMode('useLayoutEffect');
    setBoxWidth(140);
  };

  return (
    <HookLabWrapper
      meta={meta}
      onReset={reset}
      steps={[
        'Resize the anchor box while switching between `useLayoutEffect` (pre-paint) and `useEffect` (post-paint slowed down for visibility).',
        'Notice how `useLayoutEffect` aligns the badge width synchronously before paint, whereas post-paint adjustment causes a visible jump.',
      ]}
      expectedBehavior="useLayoutEffect measures DOM geometry synchronously after commit and before browser paint, eliminating tooltip/popover flicker."
      incorrectBehavior="Running heavy calculations or network fetches inside useLayoutEffect blocks painting and degrades frame rate."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {(['useLayoutEffect', 'useEffect'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                mode === m
                  ? m === 'useLayoutEffect'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-amber-600 text-white'
                  : 'border border-slate-300 dark:border-slate-700'
              }`}
            >
              {m}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setBoxWidth((w) => (w === 140 ? 280 : 140))}
            className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-medium text-white"
          >
            Toggle Anchor Width ({boxWidth}px)
          </button>
        </div>

        <div className="space-y-2 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div
            ref={boxRef}
            style={{ width: boxWidth }}
            className="rounded-lg bg-cyan-600 px-3 py-2 text-xs font-medium text-white transition-all"
          >
            Anchor Box ({boxWidth}px)
          </div>
          <div
            style={{ width: measuredWidth }}
            className="rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3 py-1.5 font-mono text-xs text-emerald-700 dark:text-emerald-300"
          >
            Measured Tooltip ({Math.round(measuredWidth)}px)
          </div>
        </div>
      </div>
    </HookLabWrapper>
  );
}

// 10. useImperativeHandle Lab
interface CustomInputHandle {
  focusInput: () => void;
  clearInput: () => void;
}

function EncapsulatedInput({ ref }: { ref: React.Ref<CustomInputHandle> }) {
  const innerRef = useRef<HTMLInputElement>(null);

  useImperativeHandle(ref, () => ({
    focusInput: () => innerRef.current?.focus(),
    clearInput: () => {
      if (innerRef.current) innerRef.current.value = '';
    },
  }));

  return (
    <input
      ref={innerRef}
      type="text"
      defaultValue="Encapsulated value"
      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
    />
  );
}

export function HookUseImperativeHandleSim({ meta }: { meta: SimulationMeta }) {
  const widgetRef = useRef<CustomInputHandle>(null);

  return (
    <HookLabWrapper
      meta={meta}
      onReset={() => widgetRef.current?.clearInput()}
      steps={[
        'Click "Call ref.focusInput()" or "Call ref.clearInput()" from the Parent.',
        'Notice the Parent can ONLY invoke the two exposed methods, keeping the child’s internal `<input>` DOM node encapsulated.',
      ]}
      expectedBehavior="In React 19, `ref` passes directly as a prop and `useImperativeHandle` exposes a clean, minimal imperative API."
      incorrectBehavior="Exposing the raw DOM element when you only want `.focus()`, or using imperative refs for declarative open/closed state."
    >
      <div className="flex flex-wrap items-center gap-3">
        <EncapsulatedInput ref={widgetRef} />
        <button
          type="button"
          onClick={() => widgetRef.current?.focusInput()}
          className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-medium text-white"
        >
          ref.current.focusInput()
        </button>
        <button
          type="button"
          onClick={() => widgetRef.current?.clearInput()}
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium dark:border-slate-700"
        >
          ref.current.clearInput()
        </button>
      </div>
    </HookLabWrapper>
  );
}
