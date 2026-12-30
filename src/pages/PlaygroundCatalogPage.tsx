import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { CheckCircle2, PlayCircle, Search } from 'lucide-react';
import { SIMULATIONS } from '@/data/simulations';
import type { SimulationCategory } from '@/types';
import { useProgress } from '@/context/ProgressContext';

const CATEGORIES: (SimulationCategory | 'All')[] = [
  'All',
  'Foundations',
  'Hooks & APIs',
  'Application Dev',
  'Rendering & Performance',
];

export function PlaygroundCatalogPage() {
  const [category, setCategory] = useState<SimulationCategory | 'All'>('All');
  const [query, setQuery] = useState('');
  const { progress } = useProgress();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SIMULATIONS.filter((s) => {
      if (category !== 'All' && s.category !== category) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold">
            <PlayCircle className="h-6 w-6 text-cyan-500" />
            Visual Playgrounds &amp; Hooks Lab
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {SIMULATIONS.length} interactive playgrounds across foundations, hooks, app development and performance.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter playgrounds or hooks..."
            aria-label="Filter playgrounds"
            className="w-full rounded-lg border border-slate-300 bg-slate-50 py-1.5 pl-9 pr-3 text-xs dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={category === cat}
            onClick={() => setCategory(cat)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
              category === cat
                ? 'bg-cyan-600 text-white'
                : 'border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {!filtered.length && <div role="status" className="lab-surface rounded-xl p-5 text-sm">
        No playgrounds match these filters. <button className="lab-choice" onClick={() => { setQuery(''); setCategory('All'); }}>Clear filters</button>
      </div>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((sim) => {
          const explored = progress.completedSimulations.includes(sim.id);
          return (
            <Link
              key={sim.id}
              to={`/playground/${sim.id}`}
              className="lab-tile flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-cyan-500/60 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="rounded bg-cyan-500/15 px-2 py-0.5 font-medium text-cyan-700 dark:text-cyan-300">
                    {sim.category}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {sim.isConceptual && (
                      <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-medium text-amber-700 dark:text-amber-300">
                        Conceptual
                      </span>
                    )}
                    {explored && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                  </div>
                </div>
                <h2 className="mt-2.5 text-base font-bold text-slate-900 dark:text-slate-100">
                  {sim.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {sim.shortDescription}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 text-xs dark:border-slate-800">
                <span className="font-mono text-slate-500">Module {sim.moduleNumber}</span>
                <span className="font-semibold text-cyan-600 dark:text-cyan-400">
                  Launch Lab →
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
