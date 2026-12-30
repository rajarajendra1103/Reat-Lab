import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import {
  AlertTriangle,
  Bookmark,
  Bug,
  CheckCircle2,
  Play,
  RotateCcw,
  ShieldAlert,
  Terminal,
  Wrench,
} from 'lucide-react';
import type { ErrorScenario } from '@/types';
import { useProgress } from '@/context/ProgressContext';
import { CopyPromptButton } from '@/components/CopyPromptButton';

type LabPhase = 'idle' | 'reproduced' | 'fixed';

export function ErrorLabWorkbench({ scenario }: { scenario: ErrorScenario }) {
  const [phase, setPhase] = useState<LabPhase>('idle');
  const [selectedCauseId, setSelectedCauseId] = useState<string | null>(null);
  const [selectedSolutionId, setSelectedSolutionId] = useState<string | null>(null);
  const { progress, toggleErrorUnderstood, toggleBookmark, isBookmarked } = useProgress();

  const understood = progress.understoodErrors.includes(scenario.id);
  const bookmarked = isBookmarked(`error:${scenario.id}`);

  useEffect(() => {
    setPhase('idle');
    setSelectedCauseId(null);
    setSelectedSolutionId(null);
  }, [scenario.id]);

  const activeBehavior =
    phase === 'fixed' ? scenario.correctedBehavior : scenario.brokenBehavior;

  const chosenCause = scenario.rootCauseOptions.find((c) => c.id === selectedCauseId);
  const chosenSolution = scenario.solutionOptions.find((s) => s.id === selectedSolutionId);

  const handleReset = () => {
    setPhase('idle');
    setSelectedCauseId(null);
    setSelectedSolutionId(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {scenario.category}
              </span>
              <span
                className={`rounded-md px-2 py-0.5 font-medium ${
                  scenario.classification === 'React Error' || scenario.classification === 'Browser Error'
                    ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                    : scenario.classification === 'React Warning'
                      ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                      : scenario.classification === 'Network Error'
                        ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                        : 'bg-violet-500/15 text-violet-700 dark:text-violet-300'
                }`}
              >
                {scenario.classification}
              </span>
              <span
                className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ${
                  scenario.severity === 'Critical'
                    ? 'bg-rose-600 text-white'
                    : scenario.severity === 'High'
                      ? 'bg-amber-600 text-white'
                      : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                }`}
              >
                {scenario.severity}
              </span>
            </div>

            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100 sm:text-2xl">
              {scenario.title}
            </h1>
            <p className="font-mono text-xs text-rose-600 dark:text-rose-400">
              {scenario.errorMessage}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              <strong>Visible Symptom:</strong> {scenario.symptom}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => toggleBookmark(`error:${scenario.id}`)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                bookmarked
                  ? 'border-cyan-500 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300'
                  : 'border-slate-200 text-slate-600 hover:border-cyan-500 dark:border-slate-700 dark:text-slate-300'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              {bookmarked ? 'Bookmarked' : 'Bookmark'}
            </button>
            <button
              type="button"
              onClick={() => toggleErrorUnderstood(scenario.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                understood
                  ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : 'border-slate-200 text-slate-700 hover:border-emerald-500 dark:border-slate-700 dark:text-slate-200'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {understood ? 'Error Understood' : 'Mark Understood'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-cyan-500 dark:border-slate-700 dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Controls + Simulated Browser Console + State Inspector */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left: Safe Reproduction & Simulated App Preview */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-sm font-semibold">
              <Bug className="h-4 w-4 text-rose-500" />
              Safe Simulation Workbench
            </h2>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                phase === 'idle'
                  ? 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  : phase === 'reproduced'
                    ? 'bg-rose-500/15 text-rose-600 dark:text-rose-300'
                    : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
              }`}
            >
              {phase === 'idle'
                ? 'Ready to Reproduce'
                : phase === 'reproduced'
                  ? 'Broken State Reproduced'
                  : 'Solution Applied'}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setPhase('reproduced')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-rose-500"
            >
              <Play className="h-3.5 w-3.5" />
              Reproduce Error Safely
            </button>
            <button
              type="button"
              onClick={() => {
                const correctSol = scenario.solutionOptions.find((s) => s.isCorrect);
                if (correctSol) setSelectedSolutionId(correctSol.id);
                setPhase('fixed');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-emerald-500"
            >
              <Wrench className="h-3.5 w-3.5" />
              Apply Solution
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950/70">
            <div className="font-semibold text-slate-800 dark:text-slate-200">
              {phase === 'idle'
                ? 'Reproduction Steps:'
                : phase === 'reproduced'
                  ? 'Observed Broken Behavior:'
                  : 'Observed Corrected Behavior:'}
            </div>
            {phase === 'idle' ? (
              <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-600 dark:text-slate-300">
                {scenario.safeReproductionSteps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-1.5 text-slate-700 dark:text-slate-300">{activeBehavior.summary}</p>
            )}
          </div>

          {/* State & Component Tree Inspector */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/70">
              <div className="font-semibold text-slate-700 dark:text-slate-200">
                Component Tree &amp; Renders ({phase === 'idle' ? 0 : activeBehavior.renderCount})
              </div>
              <ul className="mt-2 space-y-1 font-mono text-[11px]">
                {(phase === 'idle' ? ['App (Idle)'] : activeBehavior.componentTree).map(
                  (node, idx) => (
                    <li key={idx} className="text-cyan-700 dark:text-cyan-300">
                      {'└─ '.repeat(Math.min(idx, 2))}
                      {node}
                    </li>
                  )
                )}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/70">
              <div className="font-semibold text-slate-700 dark:text-slate-200">
                State &amp; Runtime Snapshot
              </div>
              <div className="mt-2 space-y-1 font-mono text-[11px]">
                {phase === 'idle' ? (
                  <span className="text-slate-500">Click Reproduce or Apply Solution to inspect.</span>
                ) : (
                  Object.entries(activeBehavior.stateSnapshot).map(([k, v]) => (
                    <div key={k} className="break-all">
                      <span className="text-slate-500">{k}:</span>{' '}
                      <span className="text-slate-900 dark:text-slate-100">
                        {Array.isArray(v) ? v.join(', ') : String(v)}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Simulated Browser Console + Execution Flow */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-6">
          <h2 className="flex items-center gap-2 text-sm font-semibold">
            <Terminal className="h-4 w-4 text-cyan-500" />
            Simulated Browser Console
          </h2>
          <div
            aria-label="Simulated browser console output"
            className="min-h-36 space-y-2 rounded-xl bg-slate-950 p-3.5 font-mono text-xs"
          >
            {phase === 'idle' ? (
              <div className="text-slate-500">
                &gt; Console ready. Click &quot;Reproduce Error Safely&quot; to inspect runtime logs.
              </div>
            ) : (
              activeBehavior.consoleLines.map((line, i) => (
                <div
                  key={i}
                  className={`rounded border px-2.5 py-1.5 ${
                    line.level === 'error'
                      ? 'border-rose-500/40 bg-rose-950/50 text-rose-300'
                      : line.level === 'warn'
                        ? 'border-amber-500/40 bg-amber-950/40 text-amber-300'
                        : 'border-emerald-500/30 bg-emerald-950/30 text-emerald-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold uppercase">[{line.level}]</span>
                    {line.source && <span className="text-[10px] opacity-75">{line.source}</span>}
                  </div>
                  <div className="mt-0.5 break-words">{line.text}</div>
                </div>
              ))
            )}
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Execution Flow Breakdown
            </h3>
            <div className="mt-2 space-y-2">
              {scenario.executionFlow.map((step) => (
                <div
                  key={step.step}
                  className={`flex items-start gap-2.5 rounded-lg border px-3 py-2 text-xs ${
                    step.outcome === 'error'
                      ? 'border-rose-500/30 bg-rose-500/10'
                      : step.outcome === 'warn'
                        ? 'border-amber-500/30 bg-amber-500/10'
                        : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/50'
                  }`}
                >
                  <span className="font-mono font-bold text-slate-500">{step.step}.</span>
                  <div>
                    <span className="font-semibold">{step.actor}:</span> {step.action}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Diagnosis: Pick Root Cause & Choose Solution */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="flex items-center gap-2 text-sm font-semibold">
            <ShieldAlert className="h-4 w-4 text-amber-500" />
            Step 1: Identify the Root Cause
          </h2>
          <div className="space-y-2">
            {scenario.rootCauseOptions.map((opt) => {
              const selected = selectedCauseId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedCauseId(opt.id)}
                  className={`w-full rounded-xl border p-3 text-left text-xs transition ${
                    selected
                      ? opt.isCorrect
                        ? 'border-emerald-500 bg-emerald-500/10'
                        : 'border-rose-500 bg-rose-500/10'
                      : 'border-slate-200 hover:border-cyan-500 dark:border-slate-800'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          {chosenCause && (
            <p
              className={`rounded-lg p-2.5 text-xs font-medium ${
                chosenCause.isCorrect
                  ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  : 'bg-rose-500/10 text-rose-700 dark:text-rose-300'
              }`}
            >
              {chosenCause.feedback}
            </p>
          )}
        </div>

        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="flex items-center gap-2 text-sm font-semibold">
            <Wrench className="h-4 w-4 text-emerald-500" />
            Step 2: Choose &amp; Apply the Fix
          </h2>
          <div className="space-y-2">
            {scenario.solutionOptions.map((opt) => {
              const selected = selectedSolutionId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setSelectedSolutionId(opt.id);
                    if (opt.isCorrect) setPhase('fixed');
                  }}
                  className={`w-full rounded-xl border p-3 text-left text-xs transition ${
                    selected
                      ? opt.isCorrect
                        ? 'border-emerald-500 bg-emerald-500/10'
                        : 'border-rose-500 bg-rose-500/10'
                      : 'border-slate-200 hover:border-cyan-500 dark:border-slate-800'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          {chosenSolution && (
            <p
              className={`rounded-lg p-2.5 text-xs font-medium ${
                chosenSolution.isCorrect
                  ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  : 'bg-rose-500/10 text-rose-700 dark:text-rose-300'
              }`}
            >
              {chosenSolution.explanation}
            </p>
          )}
        </div>
      </div>

      {/* Debugging Steps, Prevention, AI Prompt & Related Concepts */}
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 text-xs dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-sm font-semibold">Debugging Steps &amp; Root Cause</h3>
          <p className="mt-2 text-slate-600 dark:text-slate-300">{scenario.rootCause}</p>
          <ul className="mt-3 list-disc space-y-1 pl-4 text-slate-600 dark:text-slate-300">
            {scenario.debuggingSteps.map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 text-xs dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-sm font-semibold">Solution &amp; Prevention</h3>
          <p className="mt-2 text-slate-700 dark:text-slate-200">{scenario.solution}</p>
          <ul className="mt-3 list-disc space-y-1 pl-4 text-slate-600 dark:text-slate-300">
            {scenario.prevention.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 text-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-1.5 text-sm font-semibold">
              <AlertTriangle className="h-4 w-4 text-cyan-500" />
              AI Debugging Prompt
            </h3>
            <CopyPromptButton text={scenario.aiDebugPrompt} label="Copy Prompt" />
          </div>
          <p className="rounded-xl bg-slate-100 p-3 font-mono text-[11px] text-slate-700 dark:bg-slate-950 dark:text-cyan-300">
            {scenario.aiDebugPrompt}
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {scenario.relatedConcepts.map((c) => (
              <Link
                key={c.path}
                to={c.path}
                className="rounded-md bg-slate-100 px-2 py-1 font-medium text-cyan-700 hover:bg-cyan-500/15 dark:bg-slate-800 dark:text-cyan-300"
              >
                {c.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
