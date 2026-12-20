// MODEL Payment — mocks/payments.ts
const FIELDS = ['id', 'memberId', 'memberName', 'amount', 'method', 'status', 'date', 'transactionId', 'gym', 'type'];
const REQUIRED = ['memberName', 'amount', 'method'];
const DEFAULTS = { memberId: '', status: 'en attente', date: '', transactionId: '', gym: 'FitZone Cocody', type: 'Abonnement' };
function sanitize(obj = {}) { return { ...DEFAULTS, ...obj }; }
function validate(obj = {}, o = {}) {
  const errors = [];
  if (!o.partial && obj.amount === undefined) errors.push('Champ requis manquant: amount');
  if (!o.partial && !obj.method) errors.push('Champ requis manquant: method');
  return errors;
}
module.exports = { name: 'Payment', FIELDS, REQUIRED, DEFAULTS, sanitize, validate };
