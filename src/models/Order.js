// MODEL Order — mocks/orders.ts
const FIELDS = ['id', 'clientName', 'clientEmail', 'clientPhone', 'items', 'total', 'paymentMethod', 'status', 'orderDate', 'deliveryAddress', 'deliveryInfo', 'notes'];
const REQUIRED = ['clientName', 'items'];
const DEFAULTS = { clientEmail: '—', clientPhone: '—', items: [], total: 0, paymentMethod: 'Orange Money', status: 'en attente', orderDate: '', deliveryAddress: 'Abidjan', deliveryInfo: '', notes: '' };
function sanitize(obj = {}) { return { ...DEFAULTS, ...obj, orderDate: obj.orderDate || new Date().toISOString() }; }
function validate(obj = {}, { store } = {}) {
  const errors = [];
  if (!obj.clientName) errors.push('Champ requis manquant: clientName');
  if (!Array.isArray(obj.items)) errors.push('items doit être un tableau [{productId,name,quantity,price}]');
  else for (const it of obj.items) {
    if (typeof it.productId !== 'number') errors.push(`Order item sans productId numérique: ${JSON.stringify(it)}`);
    else if (store && !store.products.some((p) => p.id === it.productId)) errors.push(`productId ${it.productId} inexistant dans /api/products`);
  }
  return errors;
}
module.exports = { name: 'Order', FIELDS, REQUIRED, DEFAULTS, sanitize, validate };
