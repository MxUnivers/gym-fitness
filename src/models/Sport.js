// MODEL Sport — mocks/sports.ts
const FIELDS = ['id', 'name', 'icon', 'description', 'color', 'coaches', 'prices'];
const REQUIRED = ['name'];
const DEFAULTS = { icon: 'ri-run-line', description: '', color: 'teal', coaches: [], prices: {} };
function sanitize(obj = {}) { return { ...DEFAULTS, ...obj }; }
function validate(obj = {}, { partial = false } = {}) {
  const errors = [];
  if (!partial && !obj.name) errors.push('Champ requis manquant: name');
  if (obj.prices !== undefined && typeof obj.prices !== 'object') errors.push('prices doit être un objet {periode: prix}');
  return errors;
}
module.exports = { name: 'Sport', FIELDS, REQUIRED, DEFAULTS, sanitize, validate };
