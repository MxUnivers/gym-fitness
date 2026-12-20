// MODEL Client — mocks/clients.ts
const FIELDS = ['id', 'firstName', 'lastName', 'email', 'phone', 'indicatif', 'site', 'sport', 'abonnement', 'status', 'registeredAt', 'lastLogin', 'totalReservations', 'totalSpent', 'photo', 'address'];
const REQUIRED = ['firstName', 'lastName', 'email'];
const DEFAULTS = { phone: '—', indicatif: '+225', site: 'FitZone Cocody', sport: 'Musculation', abonnement: 'Standard', status: 'actif', registeredAt: '', lastLogin: '', totalReservations: 0, totalSpent: 0, photo: '', address: 'Abidjan' };
function sanitize(obj = {}) { return { ...DEFAULTS, ...obj }; }
function validate(obj = {}, o = {}) {
  const errors = [];
  if (!o.partial && !obj.firstName) errors.push('Champ requis manquant: firstName');
  if (!o.partial && !obj.email) errors.push('Champ requis manquant: email');
  return errors;
}
module.exports = { name: 'Client', FIELDS, REQUIRED, DEFAULTS, sanitize, validate };
