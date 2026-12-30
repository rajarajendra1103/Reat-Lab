import { useState } from 'react';
import { ChevronDown, ChevronRight, Code2 } from 'lucide-react';
import type { CodeExample } from '@/types';
import { CopyPromptButton } from './CopyPromptButton';

export function CollapsibleCodeBlock({ example }: { example: CodeExample }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-medium text-slate-800 transition hover:bg-slate-100/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:text-slate-200 dark:hover:bg-slate-800/50"
      >
        <span className="flex items-center gap-2">
          <Code2 className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
          <span>{example.title}</span>
          <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[11px] font-mono uppercase text-slate-600 dark:bg-slate-800 dark:text-slate-400">
            Optional {example.language}
          </span>
        </span>
        {open ? <ChevronDown className="h-4 w-4 text-slate-500" /> : <ChevronRight className="h-4 w-4 text-slate-500" />}
      </button>

      {open && (
        <div className="border-t border-slate-200 p-4 dark:border-slate-800">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {example.caption ?? 'Optional reference snippet — no coding required.'}
            </span>
            <CopyPromptButton text={example.code} label="Copy Code" />
          </div>
          <pre className="overflow-x-auto rounded-lg bg-slate-950 p-3.5 text-xs leading-relaxed text-slate-100">
            <code>{example.code}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
