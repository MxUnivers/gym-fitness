// MODEL Subscription — mocks/subscriptions.ts
const FIELDS = ['id', 'memberId', 'memberName', 'plan', 'gym', 'startDate', 'endDate', 'amount', 'status', 'autoRenew'];
const REQUIRED = ['memberId', 'plan'];
const DEFAULTS = { memberName: 'Membre inconnu', gym: 'FitZone Cocody', startDate: '', endDate: '', amount: 0, status: 'actif', autoRenew: false };
function sanitize(obj = {}) { return { ...DEFAULTS, ...obj }; }
function validate(obj = {}, o = {}) {
  const errors = [];
  if (!o.partial && !obj.memberId) errors.push('Champ requis manquant: memberId');
  if (!o.partial && !obj.plan) errors.push('Champ requis manquant: plan');
  return errors;
}
module.exports = { name: 'Subscription', FIELDS, REQUIRED, DEFAULTS, sanitize, validate };
