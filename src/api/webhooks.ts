// Webhooks live : le front s'abonne UNE fois au flux SSE et recharge
// uniquement la liste concernée -> mise à jour SANS recharger la page.
import { API_BASE_URL, isApiConfigured } from './config';

export interface LiveEvent {
  collection: string;
  action: 'created' | 'updated' | 'deleted' | 'notify' | 'connected' | string;
  id?: string | number | null;
  at?: string;
}

// Retourne une fonction de nettoyage. No-op si backend non configuré (mode mock).
export function subscribeLive(onEvent: (e: LiveEvent) => void): () => void {
  if (!isApiConfigured() || typeof EventSource === 'undefined') return () => {};
  let es: EventSource;
  try {
    es = new EventSource(`${API_BASE_URL}/api/webhooks/stream`);
  } catch {
    return () => {};
  }
  es.onmessage = (msg) => {
    try {
      onEvent(JSON.parse(msg.data) as LiveEvent);
    } catch {
      /* message non-JSON ignoré */
    }
  };
  return () => es.close();
}

// Déclenche une diffusion (vérifiée côté backend : collection + id doivent exister).
export async function notifyWebhook(collection: string, action = 'notify', id?: string | number) {
  if (!isApiConfigured()) throw new Error('Backend non configuré (VITE_API_URL absent)');
  const res = await fetch(`${API_BASE_URL}/api/webhooks/notify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ collection, action, id }),
  });
  if (!res.ok) throw new Error(`Webhook ${res.status}`);
  return res.json();
}

// Vérifie que le live est écouté (abonnés SSE côté serveur).
export async function webhookStatus(): Promise<{ subscribers: number; live: boolean }> {
  if (!isApiConfigured()) return { subscribers: 0, live: false };
  const res = await fetch(`${API_BASE_URL}/api/webhooks/status`);
  const json = await res.json();
  return json.data ?? json;
}
