// MODEL Reservation — mocks/reservations.ts (+ compat gymName/clientName/amount)
const FIELDS = ['id', 'firstName', 'lastName', 'indicatif', 'phone', 'site', 'sport', 'pack', 'abonnement', 'prixTotal', 'paymentMethod', 'status', 'date', 'startDate', 'endDate', 'notes'];
const REQUIRED = ['firstName', 'site', 'sport'];
const DEFAULTS = { indicatif: '+225', phone: '—', pack: '1 Mois', abonnement: 'Standard', prixTotal: 0, paymentMethod: 'Orange Money', status: 'en attente', date: '', startDate: '', endDate: '', notes: '' };
function sanitize(obj = {}) {
  const o = { ...obj };
  if (!o.site && (o.gymName || o.gym)) o.site = o.gymName || o.gym; // compat ancien format
  if (!o.firstName && o.clientName) { const parts = String(o.clientName).split(' '); o.lastName = o.lastName || parts[0] || ''; o.firstName = o.firstName || parts[1] || 'Client'; }
  if (o.prixTotal === undefined && o.amount !== undefined) o.prixTotal = o.amount;
  if (!o.startDate && o.date) o.startDate = o.date;
  if (!o.endDate && o.date) o.endDate = o.date;
  return { ...DEFAULTS, ...o };
}
function validate(obj = {}, { store } = {}) {
  const errors = [];
  if (!obj.firstName && !obj.clientName) errors.push('Champ requis manquant: firstName');
  if (!obj.site && !obj.gymName) errors.push('Champ requis manquant: site (nom de salle)');
  if (!obj.sport) errors.push('Champ requis manquant: sport');
  // Liaisons : le sport et le site doivent exister (données bien liées)
  if (store && obj.sport && !store.sports.some((s) => s.name === obj.sport)) errors.push(`sport "${obj.sport}" inexistant dans /api/sports`);
  if (store && (obj.site || obj.gymName) && !store.gyms.some((g) => g.name === (obj.site || obj.gymName))) errors.push(`site "${obj.site || obj.gymName}" inexistant dans /api/gyms`);
  return errors;
}
module.exports = { name: 'Reservation', FIELDS, REQUIRED, DEFAULTS, sanitize, validate };
