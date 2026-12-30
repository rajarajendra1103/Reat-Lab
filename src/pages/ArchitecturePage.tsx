import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { ReactFlow, Background, Controls, type Edge, type Node } from '@xyflow/react';
import {
  CheckCircle2,
  FileCode2,
  Folder,
  Gauge,
  Info,
  Layers,
  XCircle,
} from 'lucide-react';
import { ARCHITECTURE_BLUEPRINTS, PROJECT_TREE_NODES } from '@/data/architecture';
import { SIMULATIONS } from '@/data/simulations';

export function ArchitecturePage() {
  const [activeTab, setActiveTab] = useState<'tree' | 'blueprints' | 'performance'>('tree');
  const [selectedNodeId, setSelectedNodeId] = useState(PROJECT_TREE_NODES[0].id);
  const [selectedBlueprintId, setSelectedBlueprintId] = useState(ARCHITECTURE_BLUEPRINTS[1].id);
  const [archQualityView, setArchQualityView] = useState<'both' | 'good' | 'poor'>('both');

  const selectedTreeNode =
    PROJECT_TREE_NODES.find((n) => n.id === selectedNodeId) ?? PROJECT_TREE_NODES[0];
  const blueprint =
    ARCHITECTURE_BLUEPRINTS.find((b) => b.id === selectedBlueprintId) ?? ARCHITECTURE_BLUEPRINTS[0];

  const { nodes, edges } = useMemo(() => {
    const flowNodes: Node[] = blueprint.hierarchyNodes.map((n) => ({
      id: n.id,
      position: { x: n.x, y: n.y },
      data: { label: `${n.label} (${n.layer})` },
      style: {
        background: '#0f172a',
        color: '#e2e8f0',
        border: '1.5px solid #06b6d4',
        borderRadius: 10,
        padding: 10,
        fontSize: 11,
        fontWeight: 600,
      },
    }));
    const flowEdges: Edge[] = blueprint.hierarchyEdges.map((e) => ({
      id: e.id,
      source: e.source,
      target: e.target,
      label: e.label,
      animated: true,
    }));
    return { nodes: flowNodes, edges: flowEdges };
  }, [blueprint]);

  const perfSims = SIMULATIONS.filter((s) => s.category === 'Rendering & Performance');

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="flex items-center gap-2 text-2xl font-bold">
          <Layers className="h-6 w-6 text-cyan-500" />
          Architecture &amp; Performance Lab
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Inspect standard React + Vite folder boundaries, explore 7 real-world application blueprints, and compare rendering &amp; performance strategies.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {([
            ['tree', 'Project Folder Tree (22 Nodes)'],
            ['blueprints', 'App Architecture Blueprints (7)'],
            ['performance', `Rendering & Performance Labs (${perfSims.length})`],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                activeTab === id
                  ? 'bg-cyan-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: Folder Tree Explorer */}
      {activeTab === 'tree' && (
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
              Click Any Folder or File
            </h2>
            <ul className="max-h-[540px] space-y-1 overflow-y-auto pr-1">
              {PROJECT_TREE_NODES.map((node) => {
                const active = node.id === selectedTreeNode.id;
                return (
                  <li key={node.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      style={{ paddingLeft: `${12 + node.depth * 18}px` }}
                      className={`flex w-full items-center gap-2 rounded-lg py-1.5 pr-3 text-left font-mono text-xs transition ${
                        active
                          ? 'bg-cyan-500/15 font-semibold text-cyan-700 dark:text-cyan-300'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                      }`}
                    >
                      {node.kind === 'folder' ? (
                        <Folder className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                      ) : (
                        <FileCode2 className="h-3.5 w-3.5 shrink-0 text-cyan-500" />
                      )}
                      <span>{node.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
            <div>
              <span className="rounded bg-cyan-500/15 px-2 py-0.5 font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                {selectedTreeNode.path}
              </span>
              <h2 className="mt-2 text-xl font-bold">{selectedTreeNode.name}</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {selectedTreeNode.responsibility}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-50/50 p-3.5 text-xs dark:bg-emerald-950/20">
                <h3 className="flex items-center gap-1.5 font-semibold text-emerald-800 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  What Belongs Inside
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-700 dark:text-slate-300">
                  {selectedTreeNode.whatBelongs.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-rose-500/30 bg-rose-50/50 p-3.5 text-xs dark:bg-rose-950/20">
                <h3 className="flex items-center gap-1.5 font-semibold text-rose-800 dark:text-rose-300">
                  <XCircle className="h-4 w-4" />
                  What Should NOT Be Placed Inside
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-700 dark:text-slate-300">
                  {selectedTreeNode.whatDoesNotBelong.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-3.5 text-xs dark:bg-slate-950/60">
                <h3 className="font-semibold">Relationships with Other Folders</h3>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-600 dark:text-slate-300">
                  {selectedTreeNode.relationships.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-slate-50 p-3.5 text-xs dark:bg-slate-950/60">
                <h3 className="font-semibold text-amber-700 dark:text-amber-300">
                  Typical Architectural Mistakes
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-600 dark:text-slate-300">
                  {selectedTreeNode.typicalMistakes.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: 7 Blueprints */}
      {activeTab === 'blueprints' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {ARCHITECTURE_BLUEPRINTS.map((bp) => (
              <button
                key={bp.id}
                type="button"
                onClick={() => setSelectedBlueprintId(bp.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                  blueprint.id === bp.id
                    ? 'bg-cyan-600 text-white'
                    : 'border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                {bp.title}
              </button>
            ))}
          </div>

          {blueprint.isConceptualBackend && (
            <div className="flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-50 px-4 py-3 text-xs text-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>
                Educational Diagram Only: React Lab itself is 100% frontend-only with no backend or database. This diagram illustrates the client/server boundary for full-stack apps.
              </span>
            </div>
          )}

          <div className="grid gap-5 lg:grid-cols-12">
            <div className="h-72 rounded-2xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950 lg:col-span-6">
              <ReactFlow nodes={nodes} edges={edges} fitView>
                <Background />
                <Controls showInteractive={false} />
              </ReactFlow>
            </div>

            <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 text-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-6">
              <h2 className="text-lg font-bold">{blueprint.title}</h2>
              <p className="text-slate-600 dark:text-slate-300">{blueprint.subtitle}</p>
              <div>
                <div className="font-semibold text-cyan-700 dark:text-cyan-300">
                  Recommended Folders
                </div>
                <ul className="mt-1 list-disc pl-4 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                  {blueprint.folderStructure.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="font-semibold text-emerald-700 dark:text-emerald-300">
                  State Ownership &amp; Data Flow
                </div>
                <p className="mt-1 text-slate-600 dark:text-slate-300">
                  {blueprint.stateOwnership.join(' ')} {blueprint.dataFlow.join(' ')}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {blueprint.libraries.map((lib) => (
                  <span
                    key={lib}
                    className="rounded bg-slate-100 px-2 py-0.5 font-medium dark:bg-slate-800"
                  >
                    {lib}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-semibold">Routing &amp; Storage</h3>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-600 dark:text-slate-300">
                {blueprint.routing.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
                {blueprint.storageRequirements.map((s, i) => (
                  <li key={`s-${i}`}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900 md:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold">Good vs Poor Architecture Comparison</h3>
                <div className="flex gap-1.5">
                  {(['both', 'good', 'poor'] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setArchQualityView(v)}
                      className={`rounded px-2 py-0.5 text-[11px] font-medium capitalize ${
                        archQualityView === v
                          ? 'bg-cyan-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-3 space-y-2.5">
                {blueprint.goodVsPoor.map((row) => (
                  <div key={row.aspect} className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950/60">
                    <div className="font-semibold">{row.aspect}</div>
                    <div className="mt-1.5 grid gap-2 sm:grid-cols-2">
                      {(archQualityView === 'both' || archQualityView === 'good') && (
                        <div className="rounded border border-emerald-500/30 bg-emerald-500/10 p-2 text-emerald-900 dark:text-emerald-200">
                          <strong>Good:</strong> {row.good}
                        </div>
                      )}
                      {(archQualityView === 'both' || archQualityView === 'poor') && (
                        <div className="rounded border border-rose-500/30 bg-rose-500/10 p-2 text-rose-900 dark:text-rose-200">
                          <strong>Poor:</strong> {row.poor}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Rendering & Performance Comparison Labs */}
      {activeTab === 'performance' && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {perfSims.map((sim) => (
            <Link
              key={sim.id}
              to={`/playground/${sim.id}`}
              className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-cyan-500/60 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1 font-medium text-cyan-600 dark:text-cyan-400">
                  <Gauge className="h-3.5 w-3.5" />
                  Comparison Lab
                </span>
                {sim.isConceptual && (
                  <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] text-amber-700 dark:text-amber-300">
                    Illustrative
                  </span>
                )}
              </div>
              <h2 className="mt-2 text-sm font-bold">{sim.title}</h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                {sim.shortDescription}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
