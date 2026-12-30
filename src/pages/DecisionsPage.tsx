import { useMemo, useState } from 'react';
import { CheckCircle2, GitBranch, RotateCcw, XCircle } from 'lucide-react';
import {
  PROJECT_REQUIREMENTS,
  evaluateProjectRequirements,
} from '@/data/technologies';
import { ALL_QUIZZES } from '@/data/quizzes';
import { useProgress } from '@/context/ProgressContext';

export function DecisionsPage() {
  const [selectedReqs, setSelectedReqs] = useState<string[]>(['dashboard', 'shared-state']);
  const { progress, recordQuizAnswer } = useProgress();

  const toggleReq = (id: string) => {
    setSelectedReqs((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const recommendations = useMemo(
    () => evaluateProjectRequirements(selectedReqs),
    [selectedReqs]
  );

  const scenarioQuestions = useMemo(
    () =>
      ALL_QUIZZES.filter(
        (q) => q.type === 'architecture-decision' || q.type === 'identify-hook'
      ).slice(0, 6),
    []
  );

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="flex items-center gap-2 text-2xl font-bold">
              <GitBranch className="h-6 w-6 text-cyan-500" />
              Rule-Based Decision Lab
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Select your project requirements below to get deterministic, non-AI library and architecture recommendations with explicit limitations.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSelectedReqs([])}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium hover:border-cyan-500 dark:border-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Clear Requirements
          </button>
        </div>

        <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECT_REQUIREMENTS.map((req) => {
            const active = selectedReqs.includes(req.id);
            return (
              <label
                key={req.id}
                className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-xs transition ${
                  active
                    ? 'border-cyan-500 bg-cyan-500/10'
                    : 'border-slate-200 hover:border-cyan-500/50 dark:border-slate-800'
                }`}
              >
                <input
                  type="checkbox"
                  checked={active}
                  onChange={() => toggleReq(req.id)}
                  className="mt-0.5"
                />
                <div>
                  <div className="font-semibold text-slate-900 dark:text-slate-100">
                    {req.label}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {req.description}
                  </div>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* Deterministic Recommendations */}
      <div className="space-y-3">
        <h2 className="text-base font-bold">
          Deterministic Stack Recommendations ({selectedReqs.length} requirements active)
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {recommendations.map((rec) => (
            <div
              key={rec.area}
              className="rounded-2xl border border-slate-200 bg-white p-5 text-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                {rec.area}
              </div>
              <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-slate-100">
                {rec.recommended}
              </h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300">
                <strong>Why suitable:</strong> {rec.whySuitable}
              </p>
              <p className="mt-1.5 text-slate-600 dark:text-slate-300">
                <strong>When unnecessary:</strong> {rec.whenUnnecessary}
              </p>
              <p className="mt-1.5 text-slate-600 dark:text-slate-300">
                <strong>Alternatives:</strong> {rec.alternatives.join(', ')}
              </p>
              <div className="mt-2 rounded-lg bg-amber-500/10 p-2 text-amber-900 dark:text-amber-200">
                <strong>Watch out:</strong> {rec.pitfalls.join(' ')}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scenario Decision Challenges */}
      <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-base font-bold">Decision Scenario Challenges</h2>
        <p className="text-xs text-slate-500">
          Pick the right React concept, hook, or library for each project situation.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {scenarioQuestions.map((q) => {
            const attempt = progress.quizResults[q.id];
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div className="font-semibold text-slate-900 dark:text-slate-100">{q.prompt}</div>
                <div className="mt-2.5 space-y-1.5">
                  {q.options.map((opt, idx) => {
                    const selected = attempt?.selectedIndex === idx;
                    const isRight = idx === q.correctIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => recordQuizAnswer(q.id, idx, isRight)}
                        className={`w-full rounded-lg border px-3 py-2 text-left transition ${
                          attempt
                            ? isRight
                              ? 'border-emerald-500 bg-emerald-500/10 font-medium'
                              : selected
                                ? 'border-rose-500 bg-rose-500/10'
                                : 'border-slate-200 opacity-75 dark:border-slate-800'
                            : 'border-slate-200 bg-white hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-900'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {attempt && (
                  <div className="mt-2.5 flex items-start gap-1.5 text-[11px]">
                    {attempt.correct ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
                    )}
                    <span>
                      {attempt.correct
                        ? q.explanation
                        : `${q.incorrectExplanations[attempt.selectedIndex] ?? ''} ${q.explanation}`}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
