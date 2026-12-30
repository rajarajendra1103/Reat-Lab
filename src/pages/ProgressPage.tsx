import { Link } from 'react-router';
import { BarChart3, CheckCircle2 } from 'lucide-react';
import { useProgress } from '@/context/ProgressContext';
import { ALL_LESSONS, getLessonById, getLessonRoutePath } from '@/data/lessons';
import { SYLLABUS_MODULES } from '@/data/syllabus';
import { ALL_ERRORS } from '@/data/errors';
import { SIMULATIONS } from '@/data/simulations';
import { ALL_QUIZZES } from '@/data/quizzes';

export function ProgressPage() {
  const { progress } = useProgress();

  const quizAttempts = Object.values(progress.quizResults);
  const quizCorrect = quizAttempts.filter((a) => a.correct).length;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="flex items-center gap-2 text-2xl font-bold">
          <BarChart3 className="h-6 w-6 text-cyan-500" />
          Learning Progress
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Stored strictly locally in your browser&apos;s LocalStorage—export or back up anytime in Settings.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-4">
          <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-950/60">
            <div className="text-xs text-slate-500">Completed Lessons</div>
            <div className="mt-1 font-mono text-xl font-bold text-cyan-600 dark:text-cyan-400">
              {progress.completedLessons.length} / {ALL_LESSONS.length}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-950/60">
            <div className="text-xs text-slate-500">Errors Understood</div>
            <div className="mt-1 font-mono text-xl font-bold text-rose-600 dark:text-rose-400">
              {progress.understoodErrors.length} / {ALL_ERRORS.length}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-950/60">
            <div className="text-xs text-slate-500">Simulations Explored</div>
            <div className="mt-1 font-mono text-xl font-bold text-emerald-600 dark:text-emerald-400">
              {progress.completedSimulations.length} / {SIMULATIONS.length}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-950/60">
            <div className="text-xs text-slate-500">Quiz Score</div>
            <div className="mt-1 font-mono text-xl font-bold text-amber-600 dark:text-amber-400">
              {quizCorrect} / {quizAttempts.length}{' '}
              <span className="text-xs font-normal text-slate-500">({ALL_QUIZZES.length} total)</span>
            </div>
          </div>
        </div>
      </div>

      {/* 32 Module Breakdown */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-base font-bold">Module-by-Module Completion (All 32 Modules)</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {SYLLABUS_MODULES.map((mod) => {
            const done = mod.conceptIds.filter((id) =>
              progress.completedLessons.includes(id)
            ).length;
            const total = mod.conceptIds.length;
            const pct = total > 0 ? Math.round((done / total) * 100) : 0;
            const first = getLessonById(mod.conceptIds[0]);

            return (
              <div
                key={mod.id}
                className="rounded-xl border border-slate-200 p-3.5 text-xs dark:border-slate-800"
              >
                <div className="flex items-center justify-between gap-2">
                  <Link
                    to={first ? getLessonRoutePath(first) : '/syllabus'}
                    className="font-semibold text-slate-900 hover:text-cyan-600 dark:text-slate-100 dark:hover:text-cyan-400"
                  >
                    {mod.number}. {mod.title}
                  </Link>
                  <span className="flex items-center gap-1 font-mono text-slate-500">
                    {pct === 100 && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
                    {done}/{total}
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-cyan-600 dark:bg-cyan-400"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
