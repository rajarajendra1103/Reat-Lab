import { useEffect } from 'react';

export function useKeyboardShortcut(
  key: string,
  callback: (event: KeyboardEvent) => void,
  options: { metaOrCtrl?: boolean; enabled?: boolean } = {}
) {
  const { metaOrCtrl = false, enabled = true } = options;

  useEffect(() => {
    if (!enabled) return;

    const handler = (event: KeyboardEvent) => {
      if (metaOrCtrl && !(event.metaKey || event.ctrlKey)) {
        return;
      }
      if (event.key.toLowerCase() === key.toLowerCase()) {
        callback(event);
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [key, callback, metaOrCtrl, enabled]);
}
