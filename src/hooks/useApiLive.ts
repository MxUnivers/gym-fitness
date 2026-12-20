// useApiLive : comme useApiCollection + réabonnement webhook.
// Quand le backend émet (create/update/delete) sur l'une des collections surveillées,
// la liste se recharge en place -> AUCUN rechargement de page.
import { useEffect } from 'react';
import { useApiCollection } from './useApiCollection';
import { subscribeLive } from '../api/webhooks';

export function useApiLive<T>(
  fetcher: () => Promise<T[]>,
  collections: string | string[],
  deps: unknown[] = [],
) {
  const list = useApiCollection<T>(fetcher, deps);
  const watched = Array.isArray(collections) ? collections : [collections];

  useEffect(() => {
    const off = subscribeLive((e) => {
      if (e.collection && watched.includes(e.collection)) {
        list.reload(); // refresh ciblé, sans reload page
      }
    });
    return off;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [list.reload, watched.join(',')]);

  return { ...list, liveCollections: watched };
}
