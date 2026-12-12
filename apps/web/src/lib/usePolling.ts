import { useEffect } from 'react';

/**
 * Runs `task` right away and then every `intervalMs` while the tab is visible.
 * A hidden tab skips its calls and catches up the moment it is shown again.
 * Pass a stable callback (useCallback): a new one restarts the schedule.
 */
export function usePolling(task: () => unknown, intervalMs: number) {
  useEffect(() => {
    const run = () => { if (document.visibilityState !== 'hidden') void task(); };
    const onVisibility = () => { if (document.visibilityState === 'visible') run(); };
    run();
    const timer = window.setInterval(run, intervalMs);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [task, intervalMs]);
}
