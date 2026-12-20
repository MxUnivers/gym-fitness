// MIDDLEWARE 404 — réponse contrat { success:false } (évite page blanche côté front).
const { fail } = require('../utils/respond');
function notFound(req, res) {
  return fail(res, 404, `Route introuvable: ${req.method} ${req.originalUrl}`);
}
module.exports = notFound;
