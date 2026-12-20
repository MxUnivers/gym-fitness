// Hook générique : données liées à l'API (jamais d'import statique dans les pages).
// Retourne { data, status, error, reload, setData } avec Splash pendant 'loading'.
import { useCallback, useEffect, useState } from 'react';

export type ApiStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

export function useApiCollection<T>(fetcher: () => Promise<T[]>, deps: unknown[] = []) {
  const [data, setData] = useState<T[]>([]);
  const [status, setStatus] = useState<ApiStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setStatus('loading');
    setError(null);
    try {
      const res = await fetcher();
      setData(Array.isArray(res) ? res : []);
      setStatus('succeeded');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erreur API');
      setStatus('failed');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    reload();
  }, [reload]);

  return { data, setData, status, error, reload };
}
