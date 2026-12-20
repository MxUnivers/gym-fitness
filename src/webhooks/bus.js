// Bus d'événements webhooks : le backend émet sur chaque mutation CRUD,
// le frontend s'abonne en SSE (GET /api/webhooks/stream) et se met à jour SANS recharger la page.
const subscribers = new Set();

function emit(collection, action, id = null, extra = {}) {
  const event = {
    collection,
    action, // created | updated | deleted | notify
    id,
    at: new Date().toISOString(),
    ...extra,
  };
  const payload = `data: ${JSON.stringify(event)}\n\n`;
  for (const res of subscribers) {
    try {
      res.write(payload);
    } catch {
      subscribers.delete(res);
    }
  }
  return { delivered: subscribers.size, event };
}

function subscribe(res) {
  subscribers.add(res);
  return () => subscribers.delete(res);
}

function count() {
  return subscribers.size;
}

module.exports = { emit, subscribe, count };
