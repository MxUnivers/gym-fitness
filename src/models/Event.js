// MODEL Event — mocks/events.ts
const FIELDS = ['id', 'title', 'date', 'time', 'location', 'description', 'image', 'category', 'spots', 'registered'];
const REQUIRED = ['title', 'date'];
const DEFAULTS = { time: '08:00', location: 'FitZone Cocody', description: '', image: '', category: 'Événement', spots: 0, registered: 0 };
function sanitize(obj = {}) { return { ...DEFAULTS, ...obj }; }
function validate(obj = {}, o = {}) {
  const errors = [];
  if (!o.partial && !obj.title) errors.push('Champ requis manquant: title');
  if (!o.partial && !obj.date) errors.push('Champ requis manquant: date');
  return errors;
}
module.exports = { name: 'Event', FIELDS, REQUIRED, DEFAULTS, sanitize, validate };
