// MODEL Member — mocks/members.ts
const FIELDS = ['id', 'firstName', 'lastName', 'email', 'phone', 'gym', 'status', 'photo', 'joinDate', 'subscriptionType'];
const REQUIRED = ['firstName', 'lastName', 'email'];
const DEFAULTS = { phone: '—', gym: 'FitZone Cocody', status: 'actif', photo: '', joinDate: '', subscriptionType: 'Standard' };
function sanitize(obj = {}) { return { ...DEFAULTS, ...obj }; }
function validate(obj = {}, o = {}) {
  const errors = [];
  if (!o.partial && !obj.firstName) errors.push('Champ requis manquant: firstName');
  if (!o.partial && !obj.email) errors.push('Champ requis manquant: email');
  return errors;
}
module.exports = { name: 'Member', FIELDS, REQUIRED, DEFAULTS, sanitize, validate };
