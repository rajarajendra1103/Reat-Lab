import React from 'react';
import { Link, useMatch } from 'react-router';
import { CheckCircle2, Info, RotateCcw, XCircle } from 'lucide-react';
import type { SimulationMeta } from '@/types';
import { useProgress } from '@/context/ProgressContext';

interface SimFrameProps {
  meta: SimulationMeta;
  onReset: () => void;
  steps: string[];
  expectedBehavior: string;
  incorrectBehavior: string;
  children: React.ReactNode;
}

export function SimFrame({
  meta,
  onReset,
  steps,
  expectedBehavior,
  incorrectBehavior,
  children,
}: SimFrameProps) {
  const { progress, markSimulationCompleted } = useProgress();
  const embedded = !!useMatch("/learn/:module/:concept");
  const isCompleted = progress.completedSimulations.includes(meta.id);

  return (
    <div className="@container sim-frame lab-reveal space-y-4">
      <div className={embedded ? "flex flex-wrap items-center justify-between gap-3" : "lab-surface flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800"}>
        <div className="min-w-0 flex-auto basis-72 space-y-1.5">
          {(!embedded || meta.isConceptual) && <div className="flex flex-wrap items-center gap-2 text-xs">
            {!embedded && <>
            <span className="rounded-md bg-cyan-500/15 px-2 py-0.5 font-medium text-cyan-700 dark:bg-cyan-400/15 dark:text-cyan-300">
              {meta.category}
            </span>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              Module {meta.moduleNumber}
            </span>
            </>}
            {meta.isConceptual && (
              <span className="rounded-md bg-amber-500/15 px-2 py-0.5 font-medium text-amber-700 dark:bg-amber-400/15 dark:text-amber-300">
                Conceptual Simulation
              </span>
            )}
          </div>}
          {!embedded && <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100 sm:text-2xl">
            {meta.title}
          </h1>}
          <p className="max-w-3xl text-sm text-slate-600 dark:text-slate-300">
            {meta.shortDescription}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => markSimulationCompleted(meta.id)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
              isCompleted
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {isCompleted ? 'Completed' : 'Mark Explored'}
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-cyan-500 hover:text-cyan-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-cyan-400"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {meta.isConceptual && meta.conceptualNote && (
        <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-50 px-4 py-3 text-xs text-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <span>{meta.conceptualNote}</span>
        </div>
      )}

      {/* Interactive Playground Surface */}
      <div className="lab-workbench rounded-2xl border border-slate-200 p-3 dark:border-slate-700 @lg:p-5">
        {children}
      </div>

      <details open={!embedded}>
        <summary className="cursor-pointer text-sm font-semibold">How to use this lab</summary>
      <div className="mt-3 grid gap-4 @3xl:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Try it
          </h2>
          <ol className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {steps.map((step, i) => (
              <li key={i} className="flex gap-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-500/15 font-mono text-[11px] font-semibold text-cyan-700 dark:text-cyan-300">
                  {i + 1}
                </span>
                <span>{step.replaceAll('`', '')}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-xl border border-emerald-500/30 bg-emerald-50/60 p-4 dark:bg-emerald-950/20">
          <h2 className="flex items-center gap-1.5 text-sm font-semibold text-emerald-800 dark:text-emerald-300">
            <CheckCircle2 className="h-4 w-4" />
            What to expect
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {expectedBehavior.replaceAll('`', '')}
          </p>
        </div>

        <div className="rounded-xl border border-rose-500/30 bg-rose-50/60 p-4 dark:bg-rose-950/20">
          <h2 className="flex items-center gap-1.5 text-sm font-semibold text-rose-800 dark:text-rose-300">
            <XCircle className="h-4 w-4" />
            What to watch for
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {incorrectBehavior.replaceAll('`', '')}
          </p>
        </div>
      </div>

      </details>

      {!embedded && meta.relatedConceptPaths.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs dark:border-slate-800 dark:bg-slate-900">
          <span className="font-medium text-slate-500 dark:text-slate-400">Related Lessons:</span>
          {meta.relatedConceptPaths.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="rounded-md bg-slate-100 px-2.5 py-1 font-medium text-cyan-700 transition hover:bg-cyan-500/15 dark:bg-slate-800 dark:text-cyan-300"
            >
              {link.title}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
