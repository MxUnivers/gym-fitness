// MODEL Account — mocks/accounts.ts
const FIELDS = ['id', 'name', 'email', 'role', 'gym', 'status', 'lastLogin', 'createdAt'];
const REQUIRED = ['name', 'email', 'role'];
const DEFAULTS = { gym: 'Toutes les salles', status: 'Actif', lastLogin: '', createdAt: '' };
function sanitize(obj = {}) { return { ...DEFAULTS, ...obj }; }
function validate(obj = {}, o = {}) {
  const errors = [];
  if (!o.partial && !obj.name) errors.push('Champ requis manquant: name');
  if (!o.partial && !obj.email) errors.push('Champ requis manquant: email');
  return errors;
}
module.exports = { name: 'Account', FIELDS, REQUIRED, DEFAULTS, sanitize, validate };
