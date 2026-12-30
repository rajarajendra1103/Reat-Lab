import { Link } from 'react-router';
import { Compass, Search } from 'lucide-react';
import { useSearchModal } from '@/context/SearchContext';

export function NotFoundPage() {
  const { openSearch } = useSearchModal();

  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
        <Compass className="h-6 w-6" />
      </div>
      <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
        404 · Route Not Found
      </p>
      <h1 className="mt-1 text-2xl font-bold">Page Does Not Exist</h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
        No React Lab page matched this address. Jump back to the Dashboard, browse the 32-module Syllabus, or search offline.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2.5">
        <Link
          to="/"
          className="rounded-lg bg-cyan-600 px-4 py-2 text-xs font-semibold text-white hover:bg-cyan-500"
        >
          Go to Dashboard
        </Link>
        <Link
          to="/syllabus"
          className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold dark:border-slate-700"
        >
          Browse Syllabus
        </Link>
        <button
          type="button"
          onClick={openSearch}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold dark:border-slate-700"
        >
          <Search className="h-3.5 w-3.5" />
          Search
        </button>
      </div>
    </div>
  );
}
