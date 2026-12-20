// MODEL Message — mocks/messages.ts
const FIELDS = ['id', 'senderName', 'email', 'phone', 'subject', 'message', 'site', 'date', 'status', 'replies'];
const REQUIRED = ['senderName', 'email', 'subject', 'message'];
const DEFAULTS = { phone: '—', site: '—', date: '', status: 'non lu', replies: [] };
function sanitize(obj = {}) {
  const o = { ...obj };
  if (!o.senderName && o.name) o.senderName = o.name; // compat ancien contrat
  if (!o.message && o.body) o.message = o.body;
  if (!o.date) o.date = new Date().toISOString();
  if (!Array.isArray(o.replies)) o.replies = [];
  return { ...DEFAULTS, ...o };
}
function validate(obj = {}, o = {}) {
  const errors = [];
  if (!o.partial && !obj.senderName && !obj.name) errors.push('Champ requis manquant: senderName');
  if (!o.partial && !obj.subject) errors.push('Champ requis manquant: subject');
  if (!o.partial && !obj.message && !obj.body) errors.push('Champ requis manquant: message');
  return errors;
}
module.exports = { name: 'Message', FIELDS, REQUIRED, DEFAULTS, sanitize, validate };
