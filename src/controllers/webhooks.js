// CONTROLLER webhooks — vérification + push temps réel (évite le rechargement de page côté app).
const bus = require('../webhooks/bus');
const { ok, fail } = require('../utils/respond');

// GET /api/webhooks/stream — flux SSE. Le frontend s'abonne une fois et reçoit
// { collection, action, id, at } à chaque mutation -> il recharge juste la liste concernée.
function stream(req, res) {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    Connection: 'keep-alive',
  });
  res.write(`data: ${JSON.stringify({ collection: '_', action: 'connected', at: new Date().toISOString() })}\n\n`);
  const off = bus.subscribe(res);
  req.on('close', () => off());
}

// POST /api/webhooks/notify { collection, action, id? } — vérifie et diffuse.
//permet de tester / déclencher une mise à jour sans recharger : le front reçoit et refresh la liste.
function notify(req, res) {
  const { collection, action = 'notify', id = null } = req.body || {};
  if (!collection) return fail(res, 400, 'Champ requis manquant: collection');
  const { db } = require('../config/store');
  if (!db[collection]) return fail(res, 404, `Collection inconnue: ${collection}`);
  if (id !== null && !db[collection].some((x) => String(x.id) === String(id))) {
    return fail(res, 404, `${collection} introuvable: ${id}`);
  }
  const result = bus.emit(collection, action, id);
  return ok(res, { ...result.event, delivered: result.delivered, subscribers: bus.count() });
}

// GET /api/webhooks/status — vérification : abonnés connectés (le front est-il en écoute ?)
function status(req, res) {
  return ok(res, { subscribers: bus.count(), live: bus.count() > 0 });
}

module.exports = { stream, notify, status };
