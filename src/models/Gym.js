// MODEL Gym — champs EXACTS mocks/gyms.ts (/, multisites, a-propos)
const FIELDS = ['id', 'name', 'location', 'capacity', 'available', 'image'];
const REQUIRED = ['name', 'location'];
const DEFAULTS = { capacity: 0, available: 0, image: '' };
function sanitize(obj = {}) {
  // Compat ascendante : address/city -> location (évite champ vide sur la page)
  const o = { ...obj };
  if (!o.location && (o.address || o.city)) o.location = [o.address, o.city].filter(Boolean).join(', ');
  return { ...DEFAULTS, ...o, id: o.id, name: o.name || 'Salle inconnue', location: o.location || 'Abidjan' };
}
function validate(obj = {}, { partial = false } = {}) {
  const errors = [];
  if (!partial && !obj.name) errors.push('Champ requis manquant: name');
  if (!partial && !obj.location && !obj.address) errors.push('Champ requis manquant: location');
  return errors;
}
module.exports = { name: 'Gym', FIELDS, REQUIRED, DEFAULTS, sanitize, validate };
