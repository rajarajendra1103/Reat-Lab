import React from 'react';
import { useMatch } from 'react-router';
import { Package } from 'lucide-react';
import type { SimulationMeta } from '@/types';
import { HOOK_GUIDES } from '@/data/hookGuides';
import { CopyPromptButton } from '@/components/CopyPromptButton';
import { SimFrame } from './SimFrame';

interface HookLabWrapperProps {
  meta: SimulationMeta;
  onReset: () => void;
  steps: string[];
  expectedBehavior: string;
  incorrectBehavior: string;
  children: React.ReactNode;
}

export function HookLabWrapper({
  meta,
  onReset,
  steps,
  expectedBehavior,
  incorrectBehavior,
  children,
}: HookLabWrapperProps) {
  const embedded = useMatch("/learn/:module/:concept");
  const guide = HOOK_GUIDES[meta.id];

  return (
    <SimFrame
      meta={meta}
      onReset={onReset}
      steps={steps}
      expectedBehavior={expectedBehavior}
      incorrectBehavior={incorrectBehavior}
    >
      <div className="space-y-5">
        {!embedded && guide && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-950/70">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded bg-cyan-500/15 px-2 py-0.5 font-mono font-semibold text-cyan-700 dark:text-cyan-300">
                <Package className="h-3 w-3" />
                {guide.importPackage === 'custom'
                  ? 'Local Custom Hook (src/hooks/)'
                  : `import { ${guide.apiName.replace('()', '')} } from "${guide.importPackage}"`}
              </span>
              <span
                className={`rounded px-2 py-0.5 font-medium ${
                  guide.apiKind === 'React API'
                    ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                    : 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                }`}
              >
                {guide.apiKind}
              </span>
            </div>
            <CopyPromptButton text={guide.vibePrompt} label="Copy Vibe Prompt" />
          </div>
        )}

        <div>{children}</div>

        {!embedded && guide && (
          <div className="grid gap-3 border-t border-slate-200 pt-4 text-xs dark:border-slate-800 @xl:grid-cols-2 @3xl:grid-cols-3">
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950/60">
              <div className="font-semibold text-slate-900 dark:text-slate-100">What it does</div>
              <p className="mt-1 text-slate-600 dark:text-slate-300">{guide.whatItDoes}</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950/60">
              <div className="font-semibold text-emerald-700 dark:text-emerald-300">
                When to use it
              </div>
              <p className="mt-1 text-slate-600 dark:text-slate-300">{guide.whenToUse}</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950/60">
              <div className="font-semibold text-rose-700 dark:text-rose-300">
                When NOT to use it
              </div>
              <p className="mt-1 text-slate-600 dark:text-slate-300">{guide.whenNotToUse}</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950/60">
              <div className="font-semibold text-sky-700 dark:text-sky-300">
                How it differs from similar APIs
              </div>
              <p className="mt-1 text-slate-600 dark:text-slate-300">{guide.differsFrom}</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950/60">
              <div className="font-semibold text-amber-700 dark:text-amber-300">
                Common Mistakes & Relevant Errors
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-600 dark:text-slate-300">
                {guide.commonMistakes.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
              <p className="mt-1.5 font-mono text-[11px] text-rose-600 dark:text-rose-400">
                Errors: {guide.relevantErrors.join(' · ')}
              </p>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950/60">
              <div className="font-semibold text-slate-900 dark:text-slate-100">
                Practical Example & Vibe Prompt
              </div>
              <p className="mt-1 text-slate-600 dark:text-slate-300">{guide.practicalExample}</p>
              <p className="mt-2 rounded bg-slate-200/70 p-2 font-mono text-[11px] text-slate-700 dark:bg-slate-900 dark:text-cyan-300">
                &ldquo;{guide.vibePrompt}&rdquo;
              </p>
            </div>
          </div>
        )}
      </div>
    </SimFrame>
  );
}
