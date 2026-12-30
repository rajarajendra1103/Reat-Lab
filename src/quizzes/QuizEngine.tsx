import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { CheckCircle2, Filter, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { ALL_QUIZZES } from '@/data/quizzes';
import { SYLLABUS_MODULES } from '@/data/syllabus';
import { useProgress } from '@/context/ProgressContext';
import type { Difficulty, QuizQuestionType } from '@/types';

const QUESTION_TYPES: { id: QuizQuestionType | 'all'; label: string }[] = [
  { id: 'all', label: 'All Types' },
  { id: 'multiple-choice', label: 'Multiple Choice' },
  { id: 'scenario', label: 'Scenario' },
  { id: 'error-diagnosis', label: 'Error Diagnosis' },
  { id: 'concept-comparison', label: 'Concept Comparison' },
  { id: 'architecture-decision', label: 'Architecture Decision' },
  { id: 'identify-hook', label: 'Identify Hook' },
  { id: 'visual-data-flow', label: 'Visual Data Flow' },
];

export function QuizEngine() {
  const { progress, recordQuizAnswer } = useProgress();
  const [moduleFilter, setModuleFilter] = useState<number | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<QuizQuestionType | 'all'>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | 'all'>('all');
  const [page, setPage] = useState(0);
  const pageSize = 10;

  const filteredQuestions = useMemo(() => {
    return ALL_QUIZZES.filter((q) => {
      if (moduleFilter !== 'all' && q.moduleNumber !== moduleFilter) return false;
      if (typeFilter !== 'all' && q.type !== typeFilter) return false;
      if (difficultyFilter !== 'all' && q.difficulty !== difficultyFilter) return false;
      return true;
    });
  }, [moduleFilter, typeFilter, difficultyFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / pageSize));
  const safePage = Math.min(page, totalPages - 1);
  const visibleQuestions = filteredQuestions.slice(
    safePage * pageSize,
    safePage * pageSize + pageSize
  );

  const stats = useMemo(() => {
    const entries = Object.values(progress.quizResults);
    const answered = entries.length;
    const correct = entries.filter((e) => e.correct).length;
    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    return { answered, correct, accuracy };
  }, [progress.quizResults]);

  return (
    <div className="space-y-6">
      {/* Header & Score Summary */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold">
            <HelpCircle className="h-6 w-6 text-cyan-500" />
            Assessment &amp; Diagnostic Quiz Engine
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {ALL_QUIZZES.length} diagnostic questions across all 32 syllabus modules and 7 question formats.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="rounded-xl bg-slate-100 px-3 py-2 dark:bg-slate-800">
            Answered:{' '}
            <strong className="font-mono text-cyan-600 dark:text-cyan-400">
              {stats.answered}/{ALL_QUIZZES.length}
            </strong>
          </div>
          <div className="rounded-xl bg-slate-100 px-3 py-2 dark:bg-slate-800">
            Accuracy:{' '}
            <strong className="font-mono text-emerald-600 dark:text-emerald-400">
              {stats.accuracy}% ({stats.correct} correct)
            </strong>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900">
        <span className="flex items-center gap-1.5 font-semibold text-slate-500">
          <Filter className="h-3.5 w-3.5" />
          Filter:
        </span>

        <select
          aria-label="Filter by module"
          value={moduleFilter}
          onChange={(e) => {
            setModuleFilter(e.target.value === 'all' ? 'all' : Number(e.target.value));
            setPage(0);
          }}
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 dark:border-slate-700 dark:bg-slate-950"
        >
          <option value="all">All 32 Modules</option>
          {SYLLABUS_MODULES.map((m) => (
            <option key={m.id} value={m.number}>
              {m.number}. {m.title}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by question type"
          value={typeFilter}
          onChange={(e) => {
            setTypeFilter(e.target.value as QuizQuestionType | 'all');
            setPage(0);
          }}
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 dark:border-slate-700 dark:bg-slate-950"
        >
          {QUESTION_TYPES.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by difficulty"
          value={difficultyFilter}
          onChange={(e) => {
            setDifficultyFilter(e.target.value as Difficulty | 'all');
            setPage(0);
          }}
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 dark:border-slate-700 dark:bg-slate-950"
        >
          <option value="all">All Difficulties</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>

        <button
          type="button"
          onClick={() => {
            setModuleFilter('all');
            setTypeFilter('all');
            setDifficultyFilter('all');
            setPage(0);
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 hover:border-cyan-500 dark:border-slate-700"
        >
          <RotateCcw className="h-3 w-3" />
          Reset Filters
        </button>

        <span className="ml-auto font-mono text-slate-500">
          {filteredQuestions.length} matching questions
        </span>
      </div>

      {/* Questions */}
      {visibleQuestions.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
          No questions match the selected filters. Try resetting filters above.
        </div>
      ) : (
        <div className="space-y-4">
          {visibleQuestions.map((q, qIdx) => {
            const attempt = progress.quizResults[q.id];
            return (
              <div
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-bold text-cyan-600 dark:text-cyan-400">
                      #{safePage * pageSize + qIdx + 1}
                    </span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 font-medium dark:bg-slate-800">
                      Module {q.moduleNumber}
                    </span>
                    <span className="rounded bg-sky-500/15 px-2 py-0.5 text-sky-700 dark:text-sky-300">
                      {q.type}
                    </span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 dark:bg-slate-800">
                      {q.difficulty}
                    </span>
                  </div>
                  <Link
                    to={q.relatedLessonPath}
                    className="text-cyan-600 hover:underline dark:text-cyan-400"
                  >
                    Review Lesson →
                  </Link>
                </div>

                <p className="mt-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {q.prompt}
                </p>

                <div className="mt-3 grid gap-2 md:grid-cols-2">
                  {q.options.map((opt, idx) => {
                    const selected = attempt?.selectedIndex === idx;
                    const isCorrect = idx === q.correctIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => recordQuizAnswer(q.id, idx, isCorrect)}
                        className={`flex items-start gap-2 rounded-xl border p-3 text-left text-xs transition ${
                          attempt
                            ? isCorrect
                              ? 'border-emerald-500 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200'
                              : selected
                                ? 'border-rose-500 bg-rose-500/10 text-rose-900 dark:text-rose-200'
                                : 'border-slate-200 opacity-75 dark:border-slate-800'
                            : 'border-slate-200 hover:border-cyan-500 dark:border-slate-800'
                        }`}
                      >
                        <span className="mt-0.5 shrink-0 font-mono font-bold">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {attempt && (
                  <div className="mt-4 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950/60">
                    <div className="flex items-center gap-1.5 font-semibold">
                      {attempt.correct ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <XCircle className="h-4 w-4 text-rose-500" />
                      )}
                      <span>{attempt.correct ? 'Correct Answer!' : 'Incorrect Selection'}</span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-200">{q.explanation}</p>
                    {!attempt.correct && q.incorrectExplanations[attempt.selectedIndex] && (
                      <p className="text-rose-700 dark:text-rose-300">
                        Why your choice didn&apos;t fit:{' '}
                        {q.incorrectExplanations[attempt.selectedIndex]}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            disabled={safePage === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            className="rounded-lg border border-slate-300 px-3 py-1.5 font-medium disabled:opacity-40 dark:border-slate-700"
          >
            Previous Page
          </button>
          <span className="font-mono">
            Page {safePage + 1} of {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages - 1}
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            className="rounded-lg border border-slate-300 px-3 py-1.5 font-medium disabled:opacity-40 dark:border-slate-700"
          >
            Next Page
          </button>
        </div>
      )}
    </div>
  );
}
