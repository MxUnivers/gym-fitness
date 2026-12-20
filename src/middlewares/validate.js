// MIDDLEWARE validateBody(Model) — bloque les payloads incomplets AVANT le controller.
// Évite les erreurs de champs qui ensuite ne s'affichent pas sur les pages.
const { fail } = require('../utils/respond');
const { db } = require('../config/store');

function validateBody(Model, opts = {}) {
  return (req, res, next) => {
    const errors = Model.validate(req.body || {}, { partial: false, store: db, ...opts });
    if (errors.length) return fail(res, 400, `Champs invalides (${Model.name})`, errors);
    next();
  };
}

function validatePartial(Model) {
  return (req, res, next) => {
    const errors = Model.validate(req.body || {}, { partial: true, store: db });
    if (errors.length) return fail(res, 400, `Champs invalides (${Model.name})`, errors);
    next();
  };
}

module.exports = { validateBody, validatePartial };
