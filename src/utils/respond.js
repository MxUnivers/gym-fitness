// Réponse API standardisée : { success, data, total?, message? }
// Toutes les routes passent par ici -> le frontend reçoit toujours le même contrat.
function ok(res, data, total) {
  const body = { success: true, data };
  if (total !== undefined) body.total = total;
  return res.json(body);
}

function created(res, data) {
  return res.status(201).json({ success: true, data });
}

function fail(res, status, message, details) {
  return res.status(status).json({ success: false, message, ...(details ? { details } : {}) });
}

module.exports = { ok, created, fail };
