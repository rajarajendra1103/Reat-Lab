import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { Cpu } from 'lucide-react';
import { TECHNOLOGY_COMPARISONS } from '@/data/technologies';

export function TechnologiesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialId = searchParams.get('compare') ?? TECHNOLOGY_COMPARISONS[0].id;
  const [selectedId, setSelectedId] = useState(initialId);

  useEffect(() => {
    const paramId = searchParams.get('compare');
    if (paramId && TECHNOLOGY_COMPARISONS.some((t) => t.id === paramId)) {
      setSelectedId(paramId);
    }
  }, [searchParams]);

  const active =
    TECHNOLOGY_COMPARISONS.find((t) => t.id === selectedId) ?? TECHNOLOGY_COMPARISONS[0];

  const selectComparison = (id: string) => {
    setSelectedId(id);
    setSearchParams({ compare: id }, { replace: true });
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="flex items-center gap-2 text-2xl font-bold">
          <Cpu className="h-6 w-6 text-cyan-500" />
          Technology Guide &amp; Tradeoff Comparisons
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          {TECHNOLOGY_COMPARISONS.length} practical side-by-side comparisons explaining strengths, limitations, compatibility notes, and when each option becomes unnecessary.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {TECHNOLOGY_COMPARISONS.map((comp) => (
            <button
              key={comp.id}
              type="button"
              onClick={() => selectComparison(comp.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                active.id === comp.id
                  ? 'bg-cyan-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {comp.title}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-cyan-500/30 bg-cyan-500/5 px-5 py-4 text-sm">
        <span className="font-semibold text-cyan-700 dark:text-cyan-300">Decision Rule: </span>
        <span className="text-slate-700 dark:text-slate-200">{active.summaryRule}</span>
      </div>

      <div className={`grid gap-4 ${active.options.length === 3 ? 'lg:grid-cols-3' : 'md:grid-cols-2'}`}>
        {active.options.map((opt) => (
          <div
            key={opt.name}
            className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 text-xs dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">{opt.name}</h2>
              <p className="text-slate-500 dark:text-slate-400">{opt.tagline}</p>
            </div>

            <div>
              <div className="font-semibold text-emerald-700 dark:text-emerald-300">Best For</div>
              <ul className="mt-1 list-disc space-y-1 pl-4 text-slate-700 dark:text-slate-300">
                {opt.bestFor.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>

            <div>
              <div className="font-semibold text-rose-700 dark:text-rose-300">Avoid / Unnecessary When</div>
              <ul className="mt-1 list-disc space-y-1 pl-4 text-slate-700 dark:text-slate-300">
                {opt.avoidWhen.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </div>

            <div>
              <div className="font-semibold">Advantages</div>
              <ul className="mt-1 list-disc space-y-1 pl-4 text-slate-600 dark:text-slate-300">
                {opt.pros.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>

            <div>
              <div className="font-semibold text-amber-700 dark:text-amber-300">Limitations</div>
              <ul className="mt-1 list-disc space-y-1 pl-4 text-slate-600 dark:text-slate-300">
                {opt.limitations.map((l, i) => (
                  <li key={i}>{l}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg bg-slate-50 p-2.5 text-[11px] text-slate-600 dark:bg-slate-950/60 dark:text-slate-300">
              <strong>Compatibility:</strong> {opt.compatibilityNotes}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
