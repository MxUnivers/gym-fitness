// MODEL Coach — mocks/coaches.ts
const FIELDS = ['id', 'firstName', 'lastName', 'specialty', 'phone', 'email', 'gym', 'gymId', 'photo', 'status', 'coursesCount', 'rating'];
const REQUIRED = ['firstName', 'lastName', 'specialty'];
const DEFAULTS = { phone: '—', email: '—', gym: 'FitZone Cocody', gymId: 0, photo: '', status: 'active', coursesCount: 0, rating: 0 };
function sanitize(obj = {}) { return { ...DEFAULTS, ...obj }; }
function validate(obj = {}, { partial = false } = {}) {
  const errors = [];
  for (const f of REQUIRED) if (!partial && !obj[f]) errors.push(`Champ requis manquant: ${f}`);
  return errors;
}
module.exports = { name: 'Coach', FIELDS, REQUIRED, DEFAULTS, sanitize, validate };
