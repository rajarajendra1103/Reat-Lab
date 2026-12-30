import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { AlertOctagon, CheckCircle2, Search } from 'lucide-react';
import { ALL_ERRORS, ERROR_CATEGORIES } from '@/data/errors';
import { useProgress } from '@/context/ProgressContext';
import type { ErrorCategory, ErrorClassification } from '@/types';

const CLASSIFICATIONS: (ErrorClassification | 'All')[] = [
  'All',
  'React Error',
  'React Warning',
  'Browser Error',
  'Network Error',
  'Logical Bug',
];

export function ErrorsCatalogPage() {
  const [category, setCategory] = useState<ErrorCategory | 'All'>('All');
  const [classification, setClassification] = useState<ErrorClassification | 'All'>('All');
  const [query, setQuery] = useState('');
  const { progress } = useProgress();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_ERRORS.filter((err) => {
      if (category !== 'All' && err.category !== category) return false;
      if (classification !== 'All' && err.classification !== classification) return false;
      if (!q) return true;
      return (
        err.title.toLowerCase().includes(q) ||
        err.errorMessage.toLowerCase().includes(q) ||
        err.rootCause.toLowerCase().includes(q) ||
        err.symptom.toLowerCase().includes(q) ||
        err.category.toLowerCase().includes(q)
      );
    });
  }, [category, classification, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold">
            <AlertOctagon className="h-6 w-6 text-rose-500" />
            Interactive React Error Laboratory
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {ALL_ERRORS.length} real-world error &amp; bug scenarios across {ERROR_CATEGORIES.length} categories with safe loop protection and simulated browser console.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search error message, cause, symptom..."
            aria-label="Search Error Lab scenarios"
            className="w-full rounded-lg border border-slate-300 bg-slate-50 py-1.5 pl-9 pr-3 text-xs dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900">
        <select
          aria-label="Filter by error category"
          value={category}
          onChange={(e) => setCategory(e.target.value as ErrorCategory | 'All')}
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 dark:border-slate-700 dark:bg-slate-950"
        >
          <option value="All">All {ERROR_CATEGORIES.length} Categories</option>
          {ERROR_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <div className="flex flex-wrap gap-1.5">
          {CLASSIFICATIONS.map((cls) => (
            <button
              key={cls}
              type="button"
              onClick={() => setClassification(cls)}
              className={`rounded-lg px-2.5 py-1 font-medium ${
                classification === cls
                  ? 'bg-cyan-600 text-white'
                  : 'border border-slate-200 dark:border-slate-700'
              }`}
            >
              {cls}
            </button>
          ))}
        </div>

        <span className="ml-auto font-mono text-slate-500">
          {filtered.length} scenarios · {progress.understoodErrors.length} understood
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
          No error scenarios matched your filters. Try clearing search or choosing &quot;All&quot;.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((err) => {
            const understood = progress.understoodErrors.includes(err.id);
            return (
              <Link
                key={err.id}
                to={`/errors/${err.id}`}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-rose-500/50 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded bg-slate-100 px-2 py-0.5 font-medium dark:bg-slate-800">
                        {err.category}
                      </span>
                      <span className="rounded bg-rose-500/15 px-2 py-0.5 font-medium text-rose-700 dark:text-rose-300">
                        {err.classification}
                      </span>
                    </div>
                    {understood && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                  </div>
                  <h2 className="mt-2.5 text-base font-bold text-slate-900 dark:text-slate-100">
                    {err.title}
                  </h2>
                  <p className="mt-1 line-clamp-1 font-mono text-[11px] text-rose-600 dark:text-rose-400">
                    {err.errorMessage}
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-xs text-slate-600 dark:text-slate-300">
                    {err.symptom}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-2.5 text-xs dark:border-slate-800">
                  <span className="font-mono text-slate-500">Severity: {err.severity}</span>
                  <span className="font-semibold text-cyan-600 dark:text-cyan-400">
                    Reproduce &amp; Fix →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
