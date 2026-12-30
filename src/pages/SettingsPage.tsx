import { useState } from 'react';
import { Download, Moon, RotateCcw, Settings, Sun, Upload } from 'lucide-react';
import { useProgress } from '@/context/ProgressContext';

export function SettingsPage() {
  const {
    theme,
    setTheme,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  } = useProgress();
  const [importText, setImportText] = useState('');
  const [statusMsg, setStatusMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleDownload = () => {
    const json = exportProgressJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'react-lab-progress.json';
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg({ ok: true, text: 'Downloaded progress backup JSON.' });
  };

  const handleImport = () => {
    if (!importText.trim()) {
      setStatusMsg({ ok: false, text: 'Paste exported JSON before importing.' });
      return;
    }
    const res = importProgressJson(importText);
    if (res.ok) {
      setStatusMsg({ ok: true, text: 'Progress JSON validated and imported successfully!' });
      setImportText('');
    } else {
      setStatusMsg({ ok: false, text: res.error ?? 'Import failed.' });
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = importProgressJson(text);
    setStatusMsg(
      res.ok
        ? { ok: true, text: `Imported progress from "${file.name}".` }
        : { ok: false, text: res.error ?? 'Invalid JSON file.' }
    );
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="flex items-center gap-2 text-2xl font-bold">
          <Settings className="h-6 w-6 text-cyan-500" />
          Settings &amp; Local Progress Backup
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          All preferences and learning records stay strictly inside your browser&apos;s LocalStorage—no accounts, no cloud sync, no tracking.
        </p>
      </div>

      {/* Theme */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-base font-bold">Appearance Theme</h2>
        <div className="mt-3 flex gap-3">
          <button
            type="button"
            onClick={() => setTheme('light')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold ${
              theme === 'light'
                ? 'bg-cyan-600 text-white'
                : 'border border-slate-300 dark:border-slate-700'
            }`}
          >
            <Sun className="h-4 w-4" />
            Light Theme
          </button>
          <button
            type="button"
            onClick={() => setTheme('dark')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold ${
              theme === 'dark'
                ? 'bg-cyan-600 text-white'
                : 'border border-slate-300 dark:border-slate-700'
            }`}
          >
            <Moon className="h-4 w-4" />
            Dark Theme
          </button>
        </div>
      </div>

      {/* Export / Import */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-bold">Export Progress JSON</h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Download a portable JSON snapshot of completed lessons, quiz answers, bookmarks, and understood errors.
          </p>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-4 py-2 text-xs font-semibold text-white hover:bg-cyan-500"
          >
            <Download className="h-4 w-4" />
            Download Progress JSON
          </button>
        </div>

        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-bold">Import Validated Progress JSON</h2>
          <input
            type="file"
            accept=".json,application/json"
            aria-label="Upload progress JSON file"
            onChange={handleFileUpload}
            className="block w-full text-xs text-slate-500 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-100 file:px-3 file:py-1.5 file:text-xs file:font-semibold dark:file:bg-slate-800 dark:file:text-slate-200"
          />
          <textarea
            rows={4}
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder="Or paste exported JSON here..."
            aria-label="Paste progress JSON"
            className="w-full rounded-lg border border-slate-300 bg-slate-50 p-2.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
          />
          <button
            type="button"
            onClick={handleImport}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
          >
            <Upload className="h-4 w-4" />
            Validate &amp; Import JSON
          </button>
        </div>
      </div>

      {statusMsg && (
        <div
          role="status"
          className={`rounded-xl border px-4 py-3 text-xs font-medium ${
            statusMsg.ok
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
              : 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
          }`}
        >
          {statusMsg.text}
        </div>
      )}

      {/* Reset Progress */}
      <div className="rounded-2xl border border-rose-500/30 bg-white p-5 dark:bg-slate-900">
        <h2 className="text-base font-bold text-rose-600 dark:text-rose-400">
          Reset All Learning Progress
        </h2>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
          Clears completed lessons, quiz attempts, understood errors, simulations, and bookmarks from LocalStorage.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-rose-500/40 px-3.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-500/10 dark:text-rose-400"
            >
              <RotateCcw className="h-4 w-4" />
              Reset Progress
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setConfirmReset(false);
                  setStatusMsg({ ok: true, text: 'All local learning progress has been reset.' });
                }}
                className="rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white"
              >
                Confirm Permanent Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-medium dark:border-slate-700"
              >
                Cancel
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
