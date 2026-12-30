import { useEffect, useMemo, useRef, useState } from 'react';
import { ReactFlow, Background, Controls, type Edge, type Node } from '@xyflow/react';
import { motion } from 'motion/react';
import { MousePointerClick, Layers, GitCompare, Monitor, ArrowDown, ArrowUp, Plus, Trash2, ArrowUpDown, AlertCircle } from 'lucide-react';
import type { SimulationMeta } from '@/types';
import { SimFrame } from './SimFrame';

// 1. Component Tree Builder
export function ComponentTreeBuilderSim({ meta }: { meta: SimulationMeta }) {
  const [parentType, setParentType] = useState<'DashboardPage' | 'ProfilePage'>('DashboardPage');
  const [children, setChildren] = useState<{ id: string; type: 'StatCard' | 'UserBadge' | 'ActionButton' }[]>([
    { id: 'c1', type: 'StatCard' },
    { id: 'c2', type: 'StatCard' },
    { id: 'c3', type: 'ActionButton' },
  ]);
  const [selectedId, setSelectedId] = useState<string>('c1');
  const [compareMode, setCompareMode] = useState<'reuse' | 'duplication'>('reuse');

  const addChild = (type: 'StatCard' | 'UserBadge' | 'ActionButton') => {
    const id = `c-${Date.now().toString(36)}`;
    setChildren((prev) => [...prev, { id, type }]);
    setSelectedId(id);
  };

  const removeChild = (id: string) => {
    setChildren((prev) => prev.filter((c) => c.id !== id));
  };

  const reset = () => {
    setParentType('DashboardPage');
    setChildren([
      { id: 'c1', type: 'StatCard' },
      { id: 'c2', type: 'StatCard' },
      { id: 'c3', type: 'ActionButton' },
    ]);
    setSelectedId('c1');
    setCompareMode('reuse');
  };

  const { nodes, edges } = useMemo(() => {
    const flowNodes: Node[] = [
      {
        id: 'parent',
        position: { x: 200, y: 15 },
        data: { label: `<${parentType} /> (Parent)` },
        style: {
          background: '#0891b2',
          color: '#fff',
          border: 'none',
          borderRadius: 10,
          padding: 10,
          fontSize: 12,
          fontWeight: 600,
        },
      },
    ];
    const flowEdges: Edge[] = [];
    children.forEach((child, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      flowNodes.push({
        id: child.id,
        position: { x: 30 + col * 185, y: 115 + row * 80 },
        data: {
          label:
            compareMode === 'reuse'
              ? `<${child.type} />`
              : `<${child.type}Copy${idx + 1} />`,
        },
        style: {
          background: selectedId === child.id ? '#ecfeff' : '#f8fafc',
          color: '#0f172a',
          border: selectedId === child.id ? '2px solid #06b6d4' : '1px solid #cbd5e1',
          borderRadius: 8,
          padding: 8,
          fontSize: 11,
        },
      });
      flowEdges.push({
        id: `e-${child.id}`,
        source: 'parent',
        target: child.id,
        animated: selectedId === child.id,
      });
    });
    return { nodes: flowNodes, edges: flowEdges };
  }, [parentType, children, selectedId, compareMode]);

  const statCount = children.filter((c) => c.type === 'StatCard').length;

  return (
    <SimFrame
      meta={meta}
      onReset={reset}
      steps={[
        'Choose a parent page shell (DashboardPage or ProfilePage).',
        'Add or remove child components and click any node in the React Flow tree to inspect its relationship.',
        'Toggle Reuse vs Copy-Paste Duplication to see why one parameterized <StatCard /> scales cleanly.',
      ]}
      expectedBehavior="One reusable <StatCard /> component accepts different props across multiple instances—fixing a bug or spacing rule updates every card at once."
      incorrectBehavior="Copy-pasting 4 separate StatCardCopy1..4 files causes inconsistent styles and forces 4 separate edits per change."
    >
      <div className="grid gap-5 @3xl:grid-cols-12">
        <div className="space-y-4 @3xl:col-span-5">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Parent Component
            </label>
            <div className="mt-1.5 flex gap-2">
              {(['DashboardPage', 'ProfilePage'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setParentType(p)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                    parentType === p
                      ? 'bg-cyan-600 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Add Child Component
            </span>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {(['StatCard', 'UserBadge', 'ActionButton'] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => addChild(type)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <Plus className="h-3.5 w-3.5 text-cyan-500" />
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Reuse vs Duplication
            </span>
            <div className="mt-1.5 flex gap-2">
              <button
                type="button"
                onClick={() => setCompareMode('reuse')}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                  compareMode === 'reuse'
                    ? 'bg-emerald-600 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                Reusable Components ({new Set(children.map((c) => c.type)).size} templates)
              </button>
              <button
                type="button"
                onClick={() => setCompareMode('duplication')}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                  compareMode === 'duplication'
                    ? 'bg-rose-600 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                Copy-Pasted ({children.length} files)
              </button>
            </div>
          </div>

          <div className="space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex items-center justify-between text-xs font-medium">
              <span>Mounted Children ({children.length})</span>
              <span className="font-mono text-cyan-600 dark:text-cyan-400">
                StatCards: {statCount}
              </span>
            </div>
            <div className="max-h-36 space-y-1 overflow-y-auto">
              {children.map((child, idx) => (
                <div
                  key={child.id}
                  onClick={() => setSelectedId(child.id)}
                  className={`flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-1.5 text-xs ${
                    selectedId === child.id
                      ? 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                      : 'hover:bg-slate-200/60 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="font-mono">
                    {compareMode === 'reuse' ? `<${child.type} />` : `<${child.type}Copy${idx + 1} />`}
                  </span>
                  <button
                    type="button"
                    aria-label={`Remove ${child.type}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      removeChild(child.id);
                    }}
                    className="rounded p-1 text-slate-400 hover:text-rose-500"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="h-72 rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950 @3xl:col-span-7">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            fitView
            onNodeClick={(_, node) => {
              if (node.id !== 'parent') setSelectedId(node.id);
            }}
          >
            <Background />
            <Controls showInteractive={false} />
          </ReactFlow>
        </div>
      </div>
    </SimFrame>
  );
}

// 2. Props Data Flow
export function PropsDataFlowSim({ meta }: { meta: SimulationMeta }) {
  const [userName, setUserName] = useState('Ada Lovelace');
  const [plan, setPlan] = useState<'Free' | 'Pro'>('Pro');
  const [clicksUp, setClicksUp] = useState(0);
  const [lastSignal, setLastSignal] = useState<string>('Waiting for child callback...');

  const reset = () => {
    setUserName('Ada Lovelace');
    setPlan('Pro');
    setClicksUp(0);
    setLastSignal('Waiting for child callback...');
  };

  const handleUpgradeFromChild = () => {
    const nextPlan = plan === 'Free' ? 'Pro' : 'Free';
    setPlan(nextPlan);
    setClicksUp((c) => c + 1);
    setLastSignal(`Child called onTogglePlan() -> Parent updated plan to "${nextPlan}"`);
  };

  return (
    <SimFrame
      meta={meta}
      onReset={reset}
      steps={[
        'Edit parent data (`userName` or `plan`) and observe the read-only props snapshot passed down to the child.',
        'Click "Request Plan Toggle" inside the Child component to trigger the `onTogglePlan` callback upward.',
        'Watch the parent update its own state, which immediately flows back down as fresh props.',
      ]}
      expectedBehavior="Data flows down via immutable props (`name`, `plan`), and events flow up via callback props (`onTogglePlan`)."
      incorrectBehavior="Trying to write `props.plan = 'Pro'` inside the child mutates read-only inputs and breaks one-way data flow."
    >
      <div className="grid gap-6 @xl:grid-cols-2">
        {/* Parent */}
        <div className="rounded-xl border-2 border-cyan-500/40 bg-cyan-50/40 p-4 dark:bg-cyan-950/20">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
              Parent Component (Owns State)
            </span>
            <span className="rounded bg-cyan-600 px-2 py-0.5 font-mono text-[11px] text-white">
              Source of Truth
            </span>
          </div>
          <div className="mt-4 space-y-3">
            <div>
              <label htmlFor="props-name" className="block text-xs font-medium">
                Parent `userName` state
              </label>
              <input
                id="props-name"
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium">Parent `plan` state:</span>
              {(['Free', 'Pro'] as const).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setPlan(tier)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                    plan === tier
                      ? 'bg-cyan-600 text-white'
                      : 'border border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900'
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>
            <div className="rounded-lg bg-white/80 p-2.5 font-mono text-xs text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              Callback log ({clicksUp}): {lastSignal}
            </div>
          </div>
        </div>

        {/* Flow arrows + Child */}
        <div className="space-y-3">
          <div className="flex items-center justify-around rounded-lg bg-slate-100 py-2 text-xs font-medium dark:bg-slate-800">
            <span className="flex items-center gap-1 text-cyan-700 dark:text-cyan-300">
              <ArrowDown className="h-4 w-4" />
              Props Down (name, plan)
            </span>
            <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
              <ArrowUp className="h-4 w-4" />
              Callback Up (onTogglePlan)
            </span>
          </div>

          <motion.div
            key={`${userName}-${plan}`}
            initial={{ scale: 0.98, opacity: 0.8 }}
            animate={{ scale: 1, opacity: 1 }}
            className="rounded-xl border border-slate-300 bg-white p-4 shadow-xs dark:border-slate-700 dark:bg-slate-950"
          >
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Child &lt;ProfileBanner /&gt; (Read-Only Props)
            </div>
            <div className="mt-3 rounded-lg bg-slate-50 p-3 dark:bg-slate-900">
              <p className="text-sm font-semibold">{userName || '(Empty name)'}</p>
              <p className="mt-1 text-xs text-slate-500">
                Received prop tier:{' '}
                <span className="font-mono font-semibold text-cyan-600 dark:text-cyan-400">
                  {plan}
                </span>
              </p>
              <button
                type="button"
                onClick={handleUpgradeFromChild}
                className="mt-3 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-emerald-500"
              >
                Call props.onTogglePlan() ↑
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </SimFrame>
  );
}

// 3. State Playground
export function StatePlaygroundSim({ meta }: { meta: SimulationMeta }) {
  const [reactCount, setReactCount] = useState(0);
  const [darkCard, setDarkCard] = useState(false);
  const [cart, setCart] = useState<{ id: string; name: string; price: number }[]>([
    { id: 'book', name: 'React Mental Models Guide', price: 29 },
  ]);
  const [snapshotLog, setSnapshotLog] = useState<string[]>([]);
  const plainVariableRef = useRef(0);

  const incrementPlain = () => {
    plainVariableRef.current += 1;
    setSnapshotLog((prev) => [
      `Plain JS variable changed in memory to ${plainVariableRef.current} — React scheduled 0 re-renders!`,
      ...prev.slice(0, 4),
    ]);
  };

  const addThreeSnapshotBug = () => {
    setReactCount(reactCount + 1);
    setReactCount(reactCount + 1);
    setReactCount(reactCount + 1);
    setSnapshotLog((prev) => [
      `Called setCount(count + 1) x3 -> all 3 read snapshot ${reactCount}, so next count = ${reactCount + 1}`,
      ...prev.slice(0, 4),
    ]);
  };

  const addThreeFunctionalFix = () => {
    setReactCount((c) => c + 1);
    setReactCount((c) => c + 1);
    setReactCount((c) => c + 1);
    setSnapshotLog((prev) => [
      `Called setCount(c => c + 1) x3 -> queued updater incremented cleanly by +3!`,
      ...prev.slice(0, 4),
    ]);
  };

  const reset = () => {
    setReactCount(0);
    setDarkCard(false);
    setCart([{ id: 'book', name: 'React Mental Models Guide', price: 29 }]);
    setSnapshotLog([]);
    plainVariableRef.current = 0;
  };

  const derivedTotal = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <SimFrame
      meta={meta}
      onReset={reset}
      steps={[
        'Compare React `useState` counter against mutating a plain non-state JS variable.',
        'Test Snapshot Trap (+1 x3 using `count + 1`) vs Functional Updater (+3 using `c => c + 1`).',
        'Toggle the card theme and add/remove shopping cart items to observe derived total computed during render.',
      ]}
      expectedBehavior="useState persists across renders and schedules updates; derived values like cart total compute automatically during render."
      incorrectBehavior="Mutating a plain local variable or reading state right after setState fails to update the screen as expected."
    >
      <div className="grid gap-4 @xl:grid-cols-3">
        <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <h3 className="text-sm font-semibold">1. State vs Plain Variable</h3>
          <p className="mt-1 text-2xl font-bold font-mono text-cyan-600 dark:text-cyan-400">
            React State: {reactCount}
          </p>
          <p className="text-xs text-slate-500">
            Plain JS var in memory: {plainVariableRef.current} (never triggers UI render alone)
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setReactCount((c) => c + 1)}
              className="rounded-lg bg-cyan-600 px-2.5 py-1.5 text-xs font-medium text-white"
            >
              setCount(+1)
            </button>
            <button
              type="button"
              onClick={incrementPlain}
              className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium dark:border-slate-700"
            >
              Mutate Plain Var
            </button>
            <button
              type="button"
              onClick={addThreeSnapshotBug}
              className="rounded-lg bg-amber-600 px-2.5 py-1.5 text-xs font-medium text-white"
            >
              Snapshot Trap (x3)
            </button>
            <button
              type="button"
              onClick={addThreeFunctionalFix}
              className="rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-medium text-white"
            >
              Functional Updater (+3)
            </button>
          </div>
        </div>

        <div
          className={`rounded-xl border p-4 transition ${
            darkCard
              ? 'border-cyan-500 bg-slate-950 text-slate-100'
              : 'border-slate-200 bg-slate-50 text-slate-900 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-100'
          }`}
        >
          <h3 className="text-sm font-semibold">2. Boolean Toggle State</h3>
          <p className="mt-1 text-xs opacity-80">
            Current mode: <span className="font-mono">{darkCard ? 'Accent Dark' : 'Standard'}</span>
          </p>
          <button
            type="button"
            onClick={() => setDarkCard((d) => !d)}
            className="mt-4 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-medium text-white"
          >
            Toggle Card Mode
          </button>
        </div>

        <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold">3. Immutable Cart + Derived Total</h3>
            <span className="font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400">
              ${derivedTotal}
            </span>
          </div>
          <ul className="mt-2 space-y-1 text-xs">
            {cart.map((item) => (
              <li key={item.id} className="flex items-center justify-between">
                <span>
                  {item.name} (${item.price})
                </span>
                <button
                  type="button"
                  onClick={() => setCart((prev) => prev.filter((c) => c.id !== item.id))}
                  className="text-rose-500 hover:underline"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() =>
              setCart((prev) => [
                ...prev,
                {
                  id: `item-${Date.now()}`,
                  name: `Hook Pack #${prev.length + 1}`,
                  price: 15,
                },
              ])
            }
            className="mt-3 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-medium hover:border-cyan-500 dark:border-slate-700"
          >
            + Add Immutable Item ($15)
          </button>
        </div>
      </div>

      {snapshotLog.length > 0 && (
        <div className="mt-4 rounded-xl bg-slate-950 p-3 font-mono text-xs text-cyan-300">
          {snapshotLog.map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </div>
      )}
    </SimFrame>
  );
}

// 4. Rendering Timeline
export function RenderingTimelineSim({ meta }: { meta: SimulationMeta }) {
  const [phase, setPhase] = useState<number>(0);
  const [batchedCount, setBatchedCount] = useState(0);
  const [playing, setPlaying] = useState(false);
  const phases = [
    { name: 'Ready', detail: 'Run the update or step through it to see how a click reaches the screen.' },
    { name: 'Click', icon: MousePointerClick, detail: 'A click starts an event handler. The count inside this handler is a snapshot.' },
    { name: 'Queue', icon: Layers, detail: 'Three updater functions enter the queue. Each adds one to the previous result.' },
    { name: 'Render', icon: GitCompare, detail: 'React computes the new count and compares the next UI with the previous one.' },
    { name: 'Commit', icon: Monitor, detail: 'React DOM updates the count on screen. The surrounding layout stays in place.' },
  ];

  const advance = () => {
    if (phase === 3) {
      for (let i = 0; i < 3; i++) setBatchedCount(c => c + 1);
      setPlaying(false);
    }
    setPhase(phase === 4 ? 1 : phase + 1);
  };

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(advance, 950);
    return () => window.clearTimeout(timer);
  }, [playing, phase]);

  const reset = () => {
    setPlaying(false);
    setPhase(0);
    setBatchedCount(0);
  };

  return (
    <SimFrame
      meta={meta}
      onReset={reset}
      steps={[
        'Play a batch or step through it manually.',
        'The live count uses three React state updates at the final step. The animation illustrates the process at a slower pace.',
      ]}
      expectedBehavior="React batches updates in one handler. Each updater receives the previous result."
      incorrectBehavior="Reading the same snapshot three times and setting it to the same value only adds one."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button className="lab-action" onClick={() => {
            if (!playing && (phase === 0 || phase === 4)) setPhase(1);
            setPlaying(!playing);
          }}>{playing ? 'Pause' : phase > 0 && phase < 4 ? 'Resume batch' : 'Run 3 Batched Updates'}</button>
          <button className="lab-choice" onClick={() => { setPlaying(false); advance(); }}>
            Step Phase ({phase}/4)
          </button>
        </div>
        <div className="lab-output">
          <div className="relative grid grid-cols-4">
            <div aria-hidden="true" className="absolute top-5 right-[12.5%] left-[12.5%] h-0.5 bg-white/25">
              <div className="h-full bg-teal-300 motion-safe:transition-[width] motion-safe:duration-500"
                style={{ width: Math.max(0, phase - 1) * 100 / 3 + '%' }}/>
            </div>
            {phases.slice(1).map(({name, icon: Icon}, i) => (
              <div key={name} className="relative grid justify-items-center gap-2 text-xs font-semibold">
                <span className={'grid size-10 place-items-center rounded-full motion-safe:transition-all ' +
                  (phase === i + 1 ? 'bg-teal-300 text-slate-950 ring-4 ring-teal-300/25' :
                    phase > i ? 'bg-indigo-500 text-white' : 'border border-indigo-300 bg-indigo-950 text-indigo-200')}>
                  {Icon && <Icon size={19}/>}
                </span>
                {name}
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/20 pt-4" role="status">
            <div key={batchedCount} className="lab-reveal rounded-xl bg-white/10 px-4 py-2 text-center">
              <div className="text-xs text-teal-200">Live count</div>
              <strong className="text-3xl tabular-nums">{batchedCount}</strong>
            </div>
            <div key={phases[phase].name} className="lab-reveal flex-1 basis-44 text-sm">
              <strong className="text-teal-200">{phases[phase].name}</strong>
              <p>{phases[phase].detail}</p>
            </div>
          </div>
        </div>
      </div>
    </SimFrame>
  );
}

// 5. Lifecycle Simulator
function LiveChildSensor({
  channel,
  onLog,
}: {
  channel: string;
  onLog: (msg: string) => void;
}) {
  useEffect(() => {
    onLog(`[Setup] Subscribed to channel "${channel}"`);
    return () => {
      onLog(`[Cleanup] Unsubscribed from channel "${channel}"`);
    };
  }, [channel, onLog]);

  return (
    <div className="rounded-lg border border-emerald-500/40 bg-emerald-50 p-3 text-xs dark:bg-emerald-950/30">
      Mounted Live Sensor listening to <span className="font-mono font-bold">{channel}</span>
    </div>
  );
}

export function LifecycleSimulatorSim({ meta }: { meta: SimulationMeta }) {
  const [mounted, setMounted] = useState(true);
  const [channel, setChannel] = useState<'orders' | 'chat' | 'metrics'>('orders');
  const [logs, setLogs] = useState<string[]>([]);

  const appendLog = useMemo(
    () => (msg: string) => {
      setLogs((prev) => [`${new Date().toLocaleTimeString()} · ${msg}`, ...prev.slice(0, 9)]);
    },
    []
  );

  const reset = () => {
    setMounted(true);
    setChannel('orders');
    setLogs([]);
  };

  return (
    <SimFrame
      meta={meta}
      onReset={reset}
      steps={[
        'Observe [Setup] running when the child component mounts.',
        'Switch the `channel` prop to watch React run [Cleanup] for the old channel BEFORE [Setup] for the new channel.',
        'Click Unmount Child to verify final [Cleanup] runs when the component leaves the tree.',
      ]}
      expectedBehavior="Every dependency update and unmount executes previous cleanup before setting up the new effect."
      incorrectBehavior="Omitting cleanup leaves old subscriptions active on previous channels simultaneously."
    >
      <div className="grid gap-4 @xl:grid-cols-2">
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setMounted((m) => !m)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium text-white ${
                mounted ? 'bg-rose-600' : 'bg-emerald-600'
              }`}
            >
              {mounted ? 'Unmount Child' : 'Mount Child'}
            </button>
            {(['orders', 'chat', 'metrics'] as const).map((ch) => (
              <button
                key={ch}
                type="button"
                disabled={!mounted}
                onClick={() => setChannel(ch)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium disabled:opacity-40 ${
                  channel === ch
                    ? 'bg-cyan-600 text-white'
                    : 'border border-slate-300 dark:border-slate-700'
                }`}
              >
                Channel: {ch}
              </button>
            ))}
          </div>
          {mounted ? (
            <LiveChildSensor channel={channel} onLog={appendLog} />
          ) : (
            <div className="rounded-lg border border-dashed border-slate-300 p-3 text-xs text-slate-500 dark:border-slate-700">
              Child is unmounted from the tree.
            </div>
          )}
        </div>

        <div className="rounded-xl bg-slate-950 p-3 font-mono text-[11px] text-slate-200">
          <div className="mb-1.5 text-slate-400">Real React Effect Lifecycle Log:</div>
          {logs.length === 0 ? (
            <div className="text-slate-500">Waiting for events...</div>
          ) : (
            logs.map((entry, i) => <div key={i}>{entry}</div>)
          )}
        </div>
      </div>
    </SimFrame>
  );
}

// 6. List Keys Simulator
function EditableRow({ label }: { label: string }) {
  const [note, setNote] = useState('');
  const mountCount = useRef(0);
  mountCount.current += 1;

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs dark:border-slate-800 dark:bg-slate-950/60">
      <span className="font-semibold text-slate-800 dark:text-slate-200">{label}</span>
      <input
        type="text"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Type note here..."
        aria-label={`Note for ${label}`}
        className="w-44 rounded border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-900"
      />
    </div>
  );
}

export function ListKeysSimulatorSim({ meta }: { meta: SimulationMeta }) {
  const initialItems = [
    { id: 'task-1', label: 'Task A (First)' },
    { id: 'task-2', label: 'Task B (Second)' },
    { id: 'task-3', label: 'Task C (Third)' },
  ];
  const [items, setItems] = useState(initialItems);
  const [keyMode, setKeyMode] = useState<'stable' | 'index' | 'random'>('stable');

  const reverseList = () => setItems((prev) => [...prev].reverse());
  const removeFirst = () => setItems((prev) => prev.slice(1));
  const addTop = () =>
    setItems((prev) => [
      { id: `task-${Date.now().toString(36)}`, label: `New Task #${prev.length + 1}` },
      ...prev,
    ]);

  const reset = () => {
    setItems(initialItems);
    setKeyMode('stable');
  };

  return (
    <SimFrame
      meta={meta}
      onReset={reset}
      steps={[
        'Type a note like "Urgent" into Task A’s input field.',
        'Switch between Stable ID keys, Array Index keys, and Random keys.',
        'Click "Prepend New Item" or "Reverse Order" or "Delete First" and see which row keeps your typed note!',
      ]}
      expectedBehavior="With stable item.id keys, the typed note stays attached to Task A even when reversed or prepended."
      incorrectBehavior="With index keys, Task A’s typed note shifts onto whichever new item occupies slot 0; with random keys, typing wipes the input on every render!"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {(['stable', 'index', 'random'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setKeyMode(mode)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize ${
                keyMode === mode
                  ? mode === 'stable'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-rose-600 text-white'
                  : 'border border-slate-300 dark:border-slate-700'
              }`}
            >
              {mode === 'stable' ? 'Stable ID Key' : mode === 'index' ? 'Index Key (Buggy)' : 'Random Key (Destructive)'}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={addTop}
            className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-medium text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            Prepend New Item
          </button>
          <button
            type="button"
            onClick={reverseList}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium dark:border-slate-700"
          >
            <ArrowUpDown className="h-3.5 w-3.5" />
            Reverse Order
          </button>
          <button
            type="button"
            onClick={removeFirst}
            disabled={items.length === 0}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium disabled:opacity-40 dark:border-slate-700"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete First
          </button>
        </div>

        <div className="space-y-2">
          {items.map((item, idx) => {
            const key =
              keyMode === 'stable'
                ? item.id
                : keyMode === 'index'
                  ? idx
                  : `${item.id}-${Math.random()}`;
            return <EditableRow key={key} label={item.label} />;
          })}
        </div>
      </div>
    </SimFrame>
  );
}

// 7. Conditional Rendering
export function ConditionalRenderingSim({ meta }: { meta: SimulationMeta }) {
  const [status, setStatus] = useState<'loading' | 'error' | 'empty' | 'success'>('success');
  const [leakedZeroDemo, setLeakedZeroDemo] = useState(false);

  const reset = () => {
    setStatus('success');
    setLeakedZeroDemo(false);
  };

  return (
    <SimFrame
      meta={meta}
      onReset={reset}
      steps={[
        'Switch between mutually exclusive UI branches: Loading, Error, Empty, and Success.',
        'Toggle the "0 && <Badge /> Trap" to see why numeric `&&` renders a literal "0" when count is 0.',
      ]}
      expectedBehavior="Explicit status branches ensure only one clean state renders at a time, and explicit `count > 0 && ...` prevents stray `0` text."
      incorrectBehavior="Using 4 separate booleans leads to overlapping spinner + error states; `{0 && <Badge />}` prints `0` on screen."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {(['loading', 'error', 'empty', 'success'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatus(s)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize ${
                status === s
                  ? 'bg-cyan-600 text-white'
                  : 'border border-slate-300 dark:border-slate-700'
              }`}
            >
              {s}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setLeakedZeroDemo((v) => !v)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
              leakedZeroDemo
                ? 'bg-amber-600 text-white'
                : 'border border-slate-300 dark:border-slate-700'
            }`}
          >
            {leakedZeroDemo ? 'Showing Buggy `0 &&` Trap' : 'Test `0 &&` Trap'}
          </button>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/60">
          {status === 'loading' && (
            <div className="flex items-center gap-2 text-sm text-cyan-600 dark:text-cyan-400">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-cyan-500 border-t-transparent" />
              Loading records...
            </div>
          )}
          {status === 'error' && (
            <div className="flex items-center gap-2 text-sm text-rose-600 dark:text-rose-400">
              <AlertCircle className="h-4 w-4" />
              Failed to load items. Click Retry to recover.
            </div>
          )}
          {status === 'empty' && (
            <div className="text-sm text-slate-500">
              No records match your filter.{' '}
              {leakedZeroDemo ? (
                <span className="ml-2 rounded bg-rose-500/20 px-1.5 py-0.5 font-mono text-rose-600 dark:text-rose-300">
                  Stray leaked: {0 && <span>Hidden</span>}
                </span>
              ) : (
                <span className="ml-2 font-mono text-emerald-600 dark:text-emerald-400">
                  (Clean: count &gt; 0 prevents stray 0)
                </span>
              )}
            </div>
          )}
          {status === 'success' && (
            <div className="text-sm text-emerald-700 dark:text-emerald-300">
              Loaded 3 active records cleanly!
            </div>
          )}
        </div>
      </div>
    </SimFrame>
  );
}

// 8. Event Propagation
export function EventPropagationSim({ meta }: { meta: SimulationMeta }) {
  const [stopBubble, setStopBubble] = useState(false);
  const [preventForm, setPreventForm] = useState(true);
  const [trace, setTrace] = useState<string[]>([]);

  const log = (msg: string) => setTrace((prev) => [...prev, msg]);
  const reset = () => {
    setStopBubble(false);
    setPreventForm(true);
    setTrace([]);
  };

  return (
    <SimFrame
      meta={meta}
      onReset={reset}
      steps={[
        'Click the inner Target Button and inspect the Capture -> Target -> Bubble trace.',
        'Enable `stopPropagation()` and click again to see bubbling stop before the Outer Card.',
        'Submit the test form with `preventDefault()` toggled on vs off.',
      ]}
      expectedBehavior="Capture fires top-down, Target fires on the clicked button, and Bubble fires bottom-up unless `stopPropagation()` halts it."
      incorrectBehavior="Confusing `preventDefault()` (blocks browser default form reload) with `stopPropagation()` (blocks parent handler bubbling)."
    >
      <div className="grid gap-4 @xl:grid-cols-2">
        <div className="space-y-3">
          <div className="flex flex-wrap gap-3 text-xs">
            <label className="flex items-center gap-1.5 font-medium">
              <input
                type="checkbox"
                checked={stopBubble}
                onChange={(e) => setStopBubble(e.target.checked)}
              />
              Call e.stopPropagation() on Button
            </label>
            <label className="flex items-center gap-1.5 font-medium">
              <input
                type="checkbox"
                checked={preventForm}
                onChange={(e) => setPreventForm(e.target.checked)}
              />
              Call e.preventDefault() on Form
            </label>
          </div>

          <div
            onClickCapture={() => {
              setTrace([]);
              log('1. Capture: Outer Card');
            }}
            onClick={() => log('4. Bubble: Outer Card (Parent triggered!)')}
            className="cursor-pointer rounded-xl border-2 border-slate-300 bg-slate-100 p-4 dark:border-slate-700 dark:bg-slate-800/50"
          >
            <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Outer Card (onClick + onClickCapture)
            </div>
            <div
              onClickCapture={() => log('2. Capture: Inner Panel')}
              onClick={() => log('3. Bubble: Inner Panel')}
              className="mt-2 rounded-lg border border-cyan-500/40 bg-white p-3 dark:bg-slate-900"
            >
              <button
                type="button"
                onClick={(e) => {
                  if (stopBubble) e.stopPropagation();
                  log(
                    stopBubble
                      ? 'Target: Button (stopPropagation() halted bubbling!)'
                      : 'Target: Button'
                  );
                }}
                className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-medium text-white"
              >
                Click Target Button
              </button>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault(); // Never actually reload this lab page
              setTrace([
                preventForm
                  ? 'Form Submit: e.preventDefault() intercepted -> SPA updated cleanly!'
                  : 'Form Submit (Simulated Missing preventDefault): Browser WOULD reload page & lose state!',
              ]);
            }}
            className="flex items-center gap-2 rounded-xl border border-slate-200 p-3 dark:border-slate-800"
          >
            <span className="text-xs text-slate-500">Test Form:</span>
            <button
              type="submit"
              className="rounded-lg bg-emerald-600 px-3 py-1 text-xs font-medium text-white"
            >
              Submit Form
            </button>
          </form>
        </div>

        <div className="rounded-xl bg-slate-950 p-3 font-mono text-xs text-slate-200">
          <div className="mb-2 text-slate-400">Event Propagation Trace:</div>
          {trace.length === 0 ? (
            <div className="text-slate-500">Click the Target Button or Submit Form...</div>
          ) : (
            trace.map((line, i) => (
              <div key={i} className="py-0.5 text-cyan-300">
                {line}
              </div>
            ))
          )}
        </div>
      </div>
    </SimFrame>
  );
}
