// MIDDLEWARE errorHandler — toujours le dernier `app.use`. Format contrat.
const { fail } = require('../utils/respond');
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  console.error('[API ERROR]', err.message);
  return fail(res, err.status || 500, err.message || 'Erreur serveur');
}
module.exports = errorHandler;
