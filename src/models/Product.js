// MODEL Product — champs EXACTS frontend (boutique, produit, cart, admin/shop)
const FIELDS = ['id', 'name', 'category', 'price', 'stock', 'image', 'description', 'status'];
const REQUIRED = ['name', 'category', 'price'];
const DEFAULTS = { stock: 0, image: '', description: 'Aucune description', status: 'disponible' };

function sanitize(obj = {}) {
  const out = { ...DEFAULTS, ...obj };
  if (typeof out.stock === 'number' && out.stock <= 0) out.status = 'rupture';
  return pick(out);
}
function pick(obj) {
  const o = {};
  for (const f of FIELDS) o[f] = obj[f] !== undefined ? obj[f] : DEFAULTS[f];
  return o;
}
function validate(obj = {}, { partial = false } = {}) {
  const errors = [];
  for (const f of REQUIRED) {
    if (!partial && (obj[f] === undefined || obj[f] === '')) errors.push(`Champ requis manquant: ${f}`);
  }
  if (obj.price !== undefined && typeof obj.price !== 'number') errors.push('price doit être un nombre (FCFA)');
  if (obj.stock !== undefined && typeof obj.stock !== 'number') errors.push('stock doit être un nombre');
  return errors;
}
module.exports = { name: 'Product', FIELDS, REQUIRED, DEFAULTS, sanitize, validate };
