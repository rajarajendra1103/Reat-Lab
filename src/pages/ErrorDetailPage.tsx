import { Link, useParams } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { getErrorById } from '@/data/errors';
import { ErrorLabWorkbench } from '@/errors/ErrorLabWorkbench';

export function ErrorDetailPage() {
  const { id } = useParams<{ id: string }>();
  const scenario = id ? getErrorById(id) : undefined;

  if (!scenario) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-xl font-bold">Error Scenario Not Found</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          No error scenario found for ID <code>{id}</code>.
        </p>
        <Link
          to="/errors"
          className="mt-4 inline-block rounded-lg bg-cyan-600 px-4 py-2 text-xs font-semibold text-white"
        >
          Back to Error Lab
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Link
        to="/errors"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-cyan-600 dark:text-slate-300 dark:hover:text-cyan-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        All Error Lab Scenarios
      </Link>
      <ErrorLabWorkbench scenario={scenario} />
    </div>
  );
}
