// Badge de vérification : API connectée ? Données liées ? Live webhook (sans reload) ?
import { useEffect, useState } from 'react';
import { isApiConfigured, API_BASE_URL } from '../api/config';
import { verifyLinkedData } from '../api/services';
import { webhookStatus } from '../api/webhooks';

export default function ApiStatus({ endpoints = [] }) {
  const [check, setCheck] = useState(null);
  const [live, setLive] = useState(null);
  useEffect(() => {
    setCheck(verifyLinkedData());
    webhookStatus().then(setLive).catch(() => setLive({ subscribers: 0, live: false }));
  }, []);
  const connected = isApiConfigured();
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      <span className={`px-2.5 py-1 rounded-full font-semibold ${connected ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
        {connected ? `● API backend connectée (${API_BASE_URL})` : '● Mode mock lié (backend non configuré)'}
      </span>
      {check && (
        <span className={`px-2.5 py-1 rounded-full font-semibold ${check.ok ? 'bg-teal-100 text-teal-700' : 'bg-red-100 text-red-700'}`}>
          {check.ok ? '● Données bien liées' : `● ${check.errors.length} liaison(s) rompue(s)`}
        </span>
      )}
      {live && connected && (
        <span className={`px-2.5 py-1 rounded-full font-semibold ${live.live ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
          {live.live ? `● Live webhook (${live.subscribers} écoute)` : '○ Live webhook en attente (page quand même à jour au chargement)'}
        </span>
      )}
      {endpoints.length > 0 && <span className="text-gray-500">{endpoints.join(' · ')}</span>}
    </div>
  );
}
