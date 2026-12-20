// CONTROLLER générique — chaque entité a son controller qui utilise son MODEL.
// Garantit : sanitize() systématique en sortie -> aucun champ undefined vers le frontend.
const { getCollection } = require('../config/store');
const { ok, created, fail } = require('../utils/respond');

function makeCrud(collection, Model, { idField = 'id', filters = null, idPrefix = '' } = {}) {
  const all = (req, res) => {
    let data = [...getCollection(collection)].map((x) => Model.sanitize(x));
    if (filters) data = filters(data, req.query || {});
    return ok(res, data, data.length);
  };
  const one = (req, res) => {
    const item = getCollection(collection).find((x) => String(x[idField]) === String(req.params.id));
    if (!item) return fail(res, 404, `${Model.name} introuvable: ${req.params.id}`);
    return ok(res, Model.sanitize(item));
  };
  const create = (req, res) => {
    const col = getCollection(collection);
    const body = { ...req.body };
    if (body[idField] === undefined) {
      body[idField] = idPrefix
        ? `${idPrefix}${Date.now()}`
        : (col.length ? Math.max(...col.map((x) => Number(x[idField]) || 0)) + 1 : 1);
    }
    const clean = Model.sanitize(body);
    col.push(clean);
    try {
      require('../config/store').saveDb();
      require('../webhooks/bus').emit(collection, 'created', clean[idField]);
    } catch { /* persistance/webhook best-effort */ }
    return created(res, clean);
  };
  const update = (req, res) => {
    const col = getCollection(collection);
    const idx = col.findIndex((x) => String(x[idField]) === String(req.params.id));
    if (idx === -1) return fail(res, 404, `${Model.name} introuvable: ${req.params.id}`);
    col[idx] = Model.sanitize({ ...col[idx], ...req.body, [idField]: col[idx][idField] });
    try {
      require('../config/store').saveDb();
      require('../webhooks/bus').emit(collection, 'updated', col[idx][idField]);
    } catch { /* best-effort */ }
    return ok(res, col[idx]);
  };
  const remove = (req, res) => {
    const col = getCollection(collection);
    const idx = col.findIndex((x) => String(x[idField]) === String(req.params.id));
    if (idx === -1) return fail(res, 404, `${Model.name} introuvable: ${req.params.id}`);
    const [deleted] = col.splice(idx, 1);
    try {
      require('../config/store').saveDb();
      require('../webhooks/bus').emit(collection, 'deleted', deleted[idField]);
    } catch { /* best-effort */ }
    return ok(res, Model.sanitize(deleted));
  };
  return { all, one, create, update, remove };
}

module.exports = { makeCrud };
