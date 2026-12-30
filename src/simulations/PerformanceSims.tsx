import React, { Suspense, memo, useMemo, useRef, useState } from 'react';
import type { SimulationMeta } from '@/types';
import { SimFrame } from './SimFrame';

// Shared illustrative timeline comparison helper for CSR/SSR/SSG/ISR/RSC/Hydration/Bundle
function IllustrativeStrategyComparison({
  meta,
  leftTitle,
  rightTitle,
  leftBars,
  rightBars,
  tradeoffNote,
}: {
  meta: SimulationMeta;
  leftTitle: string;
  rightTitle: string;
  leftBars: { stage: string; pct: number; color: string; detail: string }[];
  rightBars: { stage: string; pct: number; color: string; detail: string }[];
  tradeoffNote: string;
}) {
  const [activeSide, setActiveSide] = useState<'both' | 'left' | 'right'>('both');

  return (
    <SimFrame
      meta={meta}
      onReset={() => setActiveSide('both')}
      steps={[
        'Compare the browser & server execution stages side by side.',
        'Switch views to isolate each strategy’s first-paint, server cost, and interactivity profile.',
      ]}
      expectedBehavior={tradeoffNote}
      incorrectBehavior="Using SSR/RSC everywhere blindly without needing SEO, or shipping a 2MB CSR bundle on slow mobile networks."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {([
            ['both', 'Side-by-Side'],
            ['left', leftTitle],
            ['right', rightTitle],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveSide(key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                activeSide === key
                  ? 'bg-cyan-600 text-white'
                  : 'border border-slate-300 dark:border-slate-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className={`grid gap-4 ${activeSide === 'both' ? '@xl:grid-cols-2' : 'grid-cols-1'}`}>
          {(activeSide === 'both' || activeSide === 'left') && (
            <div className="space-y-2.5 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <div className="text-sm font-semibold">{leftTitle}</div>
              {leftBars.map((bar) => (
                <div key={bar.stage} className="space-y-1 text-xs">
                  <div className="flex justify-between font-medium">
                    <span>{bar.stage}</span>
                    <span className="text-slate-500">{bar.detail}</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800">
                    <div className={`h-full rounded-full ${bar.color}`} style={{ width: `${bar.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {(activeSide === 'both' || activeSide === 'right') && (
            <div className="space-y-2.5 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <div className="text-sm font-semibold">{rightTitle}</div>
              {rightBars.map((bar) => (
                <div key={bar.stage} className="space-y-1 text-xs">
                  <div className="flex justify-between font-medium">
                    <span>{bar.stage}</span>
                    <span className="text-slate-500">{bar.detail}</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800">
                    <div className={`h-full rounded-full ${bar.color}`} style={{ width: `${bar.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </SimFrame>
  );
}

// 1. CSR vs SSR
export function PerfCsrVsSsrSim({ meta }: { meta: SimulationMeta }) {
  return (
    <IllustrativeStrategyComparison
      meta={meta}
      leftTitle="CSR (Vite React SPA)"
      rightTitle="SSR (Server-Rendered per Request)"
      leftBars={[
        { stage: '1. Empty HTML Shell', pct: 15, color: 'bg-slate-400', detail: 'Instant CDN' },
        { stage: '2. Download & Parse JS', pct: 55, color: 'bg-amber-500', detail: 'Blank until ready' },
        { stage: '3. Client Render + API', pct: 85, color: 'bg-cyan-500', detail: 'Interactive UI' },
      ]}
      rightBars={[
        { stage: '1. Server Render HTML', pct: 35, color: 'bg-sky-500', detail: 'SEO HTML ready' },
        { stage: '2. Visible First Paint', pct: 45, color: 'bg-emerald-500', detail: 'Fast content view' },
        { stage: '3. JS Hydrate Listeners', pct: 75, color: 'bg-cyan-500', detail: 'Interactive UI' },
      ]}
      tradeoffNote="CSR gives zero server cost and fast post-load navigation; SSR improves first-paint visibility and SEO at the cost of per-request server compute and hydration rules."
    />
  );
}

// 2. SSG vs SSR
export function PerfSsgVsSsrSim({ meta }: { meta: SimulationMeta }) {
  return (
    <IllustrativeStrategyComparison
      meta={meta}
      leftTitle="SSG (Static Build-Time HTML)"
      rightTitle="SSR (Dynamic Per-Request HTML)"
      leftBars={[
        { stage: 'Build-Time Pre-Render', pct: 90, color: 'bg-emerald-500', detail: 'Runs once at deploy' },
        { stage: 'Request Server CPU', pct: 5, color: 'bg-emerald-400', detail: 'Served from CDN' },
        { stage: 'Data Freshness', pct: 25, color: 'bg-amber-500', detail: 'Needs rebuild to update' },
      ]}
      rightBars={[
        { stage: 'Build-Time Pre-Render', pct: 15, color: 'bg-slate-400', detail: 'Minimal build work' },
        { stage: 'Request Server CPU', pct: 75, color: 'bg-amber-500', detail: 'Runs on every visit' },
        { stage: 'Data Freshness', pct: 100, color: 'bg-emerald-500', detail: 'Always live per request' },
      ]}
      tradeoffNote="SSG wins for docs, blogs, and portfolios; SSR fits personalized or rapidly changing public SEO pages."
    />
  );
}

// 3. SSG vs ISR
export function PerfSsgVsIsrSim({ meta }: { meta: SimulationMeta }) {
  return (
    <IllustrativeStrategyComparison
      meta={meta}
      leftTitle="Pure SSG"
      rightTitle="ISR (Incremental Static Regeneration)"
      leftBars={[
        { stage: '10,000 Product Pages Build', pct: 95, color: 'bg-rose-500', detail: 'Slow full rebuilds' },
        { stage: 'CDN Cache Hit Speed', pct: 95, color: 'bg-emerald-500', detail: 'Instant edge HTML' },
      ]}
      rightBars={[
        { stage: 'On-Demand / Periodic Regen', pct: 35, color: 'bg-cyan-500', detail: 'Revalidates stale pages' },
        { stage: 'CDN Cache Hit Speed', pct: 95, color: 'bg-emerald-500', detail: 'Stale-while-revalidate' },
      ]}
      tradeoffNote="ISR keeps SSG edge speed while refreshing updated products or articles in the background without rebuilding the entire site."
    />
  );
}

// 4. Client vs Server Components
export function PerfClientVsServerSim({ meta }: { meta: SimulationMeta }) {
  return (
    <IllustrativeStrategyComparison
      meta={meta}
      leftTitle="Client Components ('use client')"
      rightTitle="React Server Components (RSC)"
      leftBars={[
        { stage: 'Client JS Bundle Weight', pct: 80, color: 'bg-amber-500', detail: 'Ships component + deps' },
        { stage: 'Browser Interactivity', pct: 100, color: 'bg-emerald-500', detail: 'useState, onClick, DOM' },
        { stage: 'Server Secret Access', pct: 0, color: 'bg-rose-500', detail: 'Public browser only!' },
      ]}
      rightBars={[
        { stage: 'Client JS Bundle Weight', pct: 10, color: 'bg-emerald-500', detail: '0 KB component JS sent' },
        { stage: 'Browser Interactivity', pct: 0, color: 'bg-slate-400', detail: 'Delegates to Client leaves' },
        { stage: 'Server Secret / DB Access', pct: 100, color: 'bg-cyan-500', detail: 'Direct safe server access' },
      ]}
      tradeoffNote="Keep data-heavy, non-interactive views in Server Components and push 'use client' down to small interactive leaves."
    />
  );
}

// 5. SSR vs Hydration
export function PerfSsrVsHydrationSim({ meta }: { meta: SimulationMeta }) {
  const [hydrated, setHydrated] = useState(false);

  return (
    <SimFrame
      meta={meta}
      onReset={() => setHydrated(false)}
      steps={[
        'Try clicking the "Add to Cart" preview button BEFORE Hydration completes (non-interactive server HTML).',
        'Click "Simulate JS Hydration Complete" to attach React event listeners and see the button become live.',
      ]}
      expectedBehavior="Server HTML renders visible pixels early, then React Hydration attaches event listeners and state without replacing DOM nodes."
      incorrectBehavior="Rendering `Date.now()` or `window.innerWidth` differently on client vs server breaks hydration with mismatch errors."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setHydrated((h) => !h)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium text-white ${
              hydrated ? 'bg-emerald-600' : 'bg-amber-600'
            }`}
          >
            {hydrated ? 'Phase: Hydrated & Interactive' : 'Phase: Server HTML Only (Click to Hydrate)'}
          </button>
        </div>
        <div className="rounded-xl border border-slate-200 p-4 text-xs dark:border-slate-800">
          <div className="font-semibold">Simulated SSR Preview Button:</div>
          <button
            type="button"
            onClick={() => {
              if (!hydrated) return;
              alert('Hydrated click handled by React!');
            }}
            className={`mt-2 rounded-lg px-3 py-1.5 text-xs font-medium text-white ${
              hydrated ? 'bg-cyan-600' : 'cursor-not-allowed bg-slate-400'
            }`}
          >
            {hydrated ? 'Interactive Button (Hydrated!)' : 'Pre-Hydration HTML (Clicks Ignored Until JS Loads)'}
          </button>
        </div>
      </div>
    </SimFrame>
  );
}

// 6. Eager vs Lazy Loading
export function PerfEagerVsLazySim({ meta }: { meta: SimulationMeta }) {
  const [showHeavyTab, setShowHeavyTab] = useState(false);

  return (
    <SimFrame
      meta={meta}
      onReset={() => setShowHeavyTab(false)}
      steps={[
        'Compare Eager (bundles heavy Admin Charts into main chunk) vs React.lazy() (fetches Admin Charts chunk only when clicked).',
      ]}
      expectedBehavior="Lazy-loading secondary heavy routes keeps initial `/` startup lean and fast."
      incorrectBehavior="Putting `React.lazy(...)` inside a render function or wrapping tiny 1KB buttons in lazy chunks."
    >
      <div className="space-y-4">
        <div className="grid gap-3 @xl:grid-cols-2">
          <div className="rounded-xl border border-rose-500/30 bg-rose-500/5 p-4 text-xs">
            <div className="font-semibold">Eager Single Bundle</div>
            <p className="mt-1">Initial download includes Home + Admin Charts + PDF Export even if user never visits Admin.</p>
          </div>
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 text-xs">
            <div className="font-semibold">React.lazy() Route Splitting</div>
            <p className="mt-1">Initial download includes Home shell only; Admin chunk downloads on click.</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowHeavyTab((s) => !s)}
          className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-medium text-white"
        >
          {showHeavyTab ? 'Hide Lazy Feature' : 'Simulate Opening Lazy Feature'}
        </button>
        {showHeavyTab && (
          <div className="rounded-xl border border-cyan-500/40 bg-cyan-500/10 p-3 text-xs">
            Loaded feature chunk on demand inside &lt;Suspense fallback=&quot;...&quot;&gt;!
          </div>
        )}
      </div>
    </SimFrame>
  );
}

// 7. Memoized vs Non-memoized real performance.now()
function computePrimeSum(limit: number) {
  const start = performance.now();
  let sum = 0;
  for (let i = 2; i < limit; i += 1) {
    sum += (i * 17) % 97;
  }
  return { sum, ms: Number((performance.now() - start).toFixed(2)) };
}

export function PerfMemoVsUnmemoSim({ meta }: { meta: SimulationMeta }) {
  const [limit, setLimit] = useState(120000);
  const [ticks, setTicks] = useState(0);
  const [memoOn, setMemoOn] = useState(true);

  const memoized = useMemo(() => computePrimeSum(limit), [limit]);
  const result = memoOn ? memoized : computePrimeSum(limit);

  return (
    <SimFrame
      meta={meta}
      onReset={() => {
        setLimit(120000);
        setTicks(0);
        setMemoOn(true);
      }}
      steps={[
        'Click "Unrelated UI Tick" with `useMemo` ON vs OFF and observe real `performance.now()` execution time.',
      ]}
      expectedBehavior="useMemo avoids re-running costly pure derivations when unrelated state updates."
      incorrectBehavior="Memoizing trivial 2-line math everywhere adds dependency-check overhead without real benefit."
    >
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMemoOn((m) => !m)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium text-white ${
              memoOn ? 'bg-emerald-600' : 'bg-rose-600'
            }`}
          >
            Memoization: {memoOn ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            onClick={() => setTicks((t) => t + 1)}
            className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-medium text-white"
          >
            Unrelated UI Tick ({ticks})
          </button>
        </div>
        <div className="rounded-xl bg-slate-950 p-3 font-mono text-xs text-cyan-300">
          Sum: {result.sum} · Measured CPU time: {result.ms} ms ({memoOn && ticks > 0 ? 'cached!' : 'computed this render'})
        </div>
      </div>
    </SimFrame>
  );
}

// 8. Normal list vs Virtualization (Real DOM count!)
const BIG_LIST = Array.from({ length: 2000 }, (_, i) => `Event Log Entry #${i + 1}`);

export function PerfListVsVirtualizationSim({ meta }: { meta: SimulationMeta }) {
  const [virtualized, setVirtualized] = useState(true);
  const [scrollTop, setScrollTop] = useState(0);
  const rowHeight = 28;
  const viewportHeight = 196;

  const startIdx = Math.max(0, Math.floor(scrollTop / rowHeight) - 2);
  const visibleCount = Math.ceil(viewportHeight / rowHeight) + 4;
  const endIdx = Math.min(BIG_LIST.length, startIdx + visibleCount);
  const visibleSlice = virtualized ? BIG_LIST.slice(startIdx, endIdx) : BIG_LIST;

  return (
    <SimFrame
      meta={meta}
      onReset={() => {
        setVirtualized(true);
        setScrollTop(0);
      }}
      steps={[
        'Scroll the 2,000-row list with Virtualization ON (~11 live DOM nodes) vs OFF (all 2,000 DOM nodes mounted).',
      ]}
      expectedBehavior="Windowing keeps DOM node count constant (~11–20 nodes) so scrolling remains smooth even on 50,000-row feeds."
      incorrectBehavior="Mounting thousands of complex DOM rows simultaneously chokes layout and scroll performance."
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setVirtualized((v) => !v)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium text-white ${
              virtualized ? 'bg-emerald-600' : 'bg-rose-600'
            }`}
          >
            Mode: {virtualized ? 'Virtualized Windowing' : 'Unvirtualized (All 2,000 DOM Nodes)'}
          </button>
          <span className="font-mono text-xs text-cyan-600 dark:text-cyan-400">
            Mounted DOM Row Nodes: {visibleSlice.length} / {BIG_LIST.length}
          </span>
        </div>

        <div
          onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
          style={{ height: viewportHeight }}
          className="overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950"
        >
          {virtualized ? (
            <div style={{ height: BIG_LIST.length * rowHeight, position: 'relative' }}>
              <div style={{ transform: `translateY(${startIdx * rowHeight}px)` }}>
                {visibleSlice.map((row) => (
                  <div
                    key={row}
                    style={{ height: rowHeight }}
                    className="border-b border-slate-200 px-3 py-1 font-mono text-xs dark:border-slate-800"
                  >
                    {row}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            visibleSlice.map((row) => (
              <div
                key={row}
                style={{ height: rowHeight }}
                className="border-b border-slate-200 px-3 py-1 font-mono text-xs dark:border-slate-800"
              >
                {row}
              </div>
            ))
          )}
        </div>
      </div>
    </SimFrame>
  );
}

// 9. Single Bundle vs Code Splitting
export function PerfBundleVsSplittingSim({ meta }: { meta: SimulationMeta }) {
  return (
    <IllustrativeStrategyComparison
      meta={meta}
      leftTitle="Single Monolith Bundle"
      rightTitle="Route + Feature Code Splitting"
      leftBars={[
        { stage: 'Initial main.js Payload', pct: 95, color: 'bg-rose-500', detail: 'All routes + charts upfront' },
        { stage: 'Time to Interactive', pct: 80, color: 'bg-amber-500', detail: 'Parses unused routes' },
      ]}
      rightBars={[
        { stage: 'Initial main.js Payload', pct: 30, color: 'bg-emerald-500', detail: 'Core shell + active route' },
        { stage: 'Secondary Route Chunks', pct: 25, color: 'bg-cyan-500', detail: 'Fetched on navigation' },
      ]}
      tradeoffNote="Splitting heavy secondary routes shrinks initial JS download and parse time while keeping navigation smooth with Suspense + ErrorBoundary."
    />
  );
}

// 10. Suspense Fallback vs Resolved Content (Real Suspense!)
function LazyAsyncCard({ resource }: { resource: Promise<string> }) {
  const text = React.use(resource);
  return (
    <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs text-emerald-800 dark:text-emerald-200">
      Resolved Content: {text}
    </div>
  );
}

export function PerfSuspenseFallbackSim({ meta }: { meta: SimulationMeta }) {
  const [resource, setResource] = useState<Promise<string> | null>(null);

  const triggerLoad = () => {
    setResource(
      new Promise((resolve) =>
        setTimeout(() => resolve('Suspense boundary swapped fallback -> live content cleanly!'), 650)
      )
    );
  };

  return (
    <SimFrame
      meta={meta}
      onReset={() => setResource(null)}
      steps={[
        'Click "Trigger Suspense Load" to watch a real React `<Suspense fallback>` appear while the Promise resolves.',
      ]}
      expectedBehavior="Suspense displays declarative fallback UI automatically while a child suspends, without scattering `isLoading` booleans everywhere."
      incorrectBehavior="Putting `React.lazy()` or `new Promise()` creation inside render causes fallback flicker loops."
    >
      <div className="space-y-3">
        <button
          type="button"
          onClick={triggerLoad}
          className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-medium text-white"
        >
          Trigger Suspense Load (650ms)
        </button>
        {resource ? (
          <Suspense
            fallback={
              <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-4 text-xs font-medium text-cyan-700 dark:text-cyan-300">
                Suspense Fallback Active: Loading resource...
              </div>
            }
          >
            <LazyAsyncCard resource={resource} />
          </Suspense>
        ) : (
          <div className="text-xs text-slate-500">Click above to trigger the real Suspense boundary.</div>
        )}
      </div>
    </SimFrame>
  );
}

// 11. Optimized vs Unnecessary Component Rendering
const SlowStaticPanel = memo(function SlowStaticPanel({ title }: { title: string }) {
  const renders = useRef(0);
  renders.current += 1;
  return (
    <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3 text-xs">
      <div className="font-semibold">{title} (Colocated / Memoized)</div>
      <div className="mt-1 font-mono text-emerald-700 dark:text-emerald-300">
        Render count: {renders.current}
      </div>
    </div>
  );
});

function UnoptimizedSibling({ title, parentTick }: { title: string; parentTick: number }) {
  const renders = useRef(0);
  renders.current += 1;
  return (
    <div className="rounded-xl border border-rose-500/30 bg-rose-500/5 p-3 text-xs">
      <div className="font-semibold">{title} (Un-memoized Child · tick {parentTick})</div>
      <div className="mt-1 font-mono text-rose-700 dark:text-rose-300">
        Render count: {renders.current}
      </div>
    </div>
  );
}

export function PerfOptimizedVsUnnecessarySim({ meta }: { meta: SimulationMeta }) {
  const [tick, setTick] = useState(0);

  return (
    <SimFrame
      meta={meta}
      onReset={() => setTick(0)}
      steps={[
        'Click "Update Parent Counter" multiple times.',
        'Watch the unoptimized sibling re-render on every parent tick while the memoized/isolated panel stays at 1 render.',
      ]}
      expectedBehavior="Colocating fast state (or selectively memoizing pure heavy siblings) prevents cascading wasted renders."
      incorrectBehavior="Lifting rapidly typing input state to the root `<App />` component forces the entire page tree to re-render on every keystroke."
    >
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setTick((t) => t + 1)}
          className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-medium text-white"
        >
          Update Parent Counter ({tick})
        </button>
        <div className="grid gap-3 @xl:grid-cols-2">
          <SlowStaticPanel title="Heavy Analytics Grid" />
          <UnoptimizedSibling title="Unrelated Sibling Card" parentTick={tick} />
        </div>
      </div>
    </SimFrame>
  );
}
