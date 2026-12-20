// CONTROLLERS — 1 par page/domaine, tous branchés sur leur MODEL + store.
const { makeCrud } = require('./crudFactory');
const Models = require('../models');
const { getCollection } = require('../config/store');
const { ok, created } = require('../utils/respond');

function productFilters(data, q) {
  let out = [...data];
  if (q.category) out = out.filter((p) => p.category === q.category);
  if (q.search) { const s = q.search.toLowerCase(); out = out.filter((p) => p.name.toLowerCase().includes(s) || p.description.toLowerCase().includes(s)); }
  if (q.sort === 'price_asc') out.sort((a, b) => a.price - b.price);
  if (q.sort === 'price_desc') out.sort((a, b) => b.price - a.price);
  if (q.sort === 'name') out.sort((a, b) => a.name.localeCompare(b.name));
  if (q.limit) out = out.slice(0, Number(q.limit));
  return out;
}

module.exports = {
  gyms: makeCrud('gyms', Models.Gym),
  sports: makeCrud('sports', Models.Sport),
  coaches: makeCrud('coaches', Models.Coach),
  products: makeCrud('products', Models.Product, { filters: productFilters }),
  events: makeCrud('events', Models.Event, { idPrefix: '' }),
  reservations: makeCrud('reservations', Models.Reservation, { idPrefix: 'RES' }),
  orders: makeCrud('orders', Models.Order, { idPrefix: 'CMD' }),
  clients: makeCrud('clients', Models.Client, { idPrefix: 'CLI' }),
  members: makeCrud('members', Models.Member, { idPrefix: 'MEM' }),
  subscriptions: makeCrud('subscriptions', Models.Subscription, { idPrefix: 'SUB' }),
  courses: makeCrud('courses', Models.Course),
  payments: makeCrud('payments', Models.Payment, { idPrefix: 'PAY' }),
  messages: makeCrud('messages', Models.Message, { idPrefix: 'MSG' }),
  accounts: makeCrud('accounts', Models.Account),

  // Auth (client/login, client/register) — répond toujours { token, client } complet
  auth: {
    login(req, res) {
      const clients = getCollection('clients');
      const client = Models.Client.sanitize(clients[0] || { firstName: 'Client', lastName: '', email: req.body?.email || '—' });
      return ok(res, { token: 'mock-jwt', client });
    },
    register(req, res) {
      const clients = getCollection('clients');
      const client = Models.Client.sanitize({ id: `CLI${Date.now()}`, status: 'actif', ...req.body });
      clients.push(client);
      try {
        require('../config/store').saveDb();
        require('../webhooks/bus').emit('clients', 'created', client.id);
      } catch { /* best-effort */ }
      return created(res, { token: 'mock-jwt', client });
    },
  },

  // Statistics (admin, admin/statistics)
  statistics: {
    all(req, res) {
      const { db } = require('../config/store');
      return ok(res, {
        members: db.members.length,
        revenue: db.payments.reduce((s, p) => s + (p.amount || 0), 0),
        reservations: db.reservations.length,
        monthlyRevenue: [],
      });
    },
  },

  // Health (vérifie APIs + liaisons sur tout le site)
  health: {
    check(req, res) {
      const { db } = require('../config/store');
      const errors = [];
      const sportNames = new Set(db.sports.map((s) => s.name));
      const gymNames = new Set(db.gyms.map((g) => g.name));
      const productIds = new Set(db.products.map((p) => p.id));
      for (const r of db.reservations) {
        if (r.sport && !sportNames.has(r.sport)) errors.push(`Reservation ${r.id}: sport "${r.sport}" inconnu`);
        if (r.site && !gymNames.has(r.site)) errors.push(`Reservation ${r.id}: site "${r.site}" inconnu`);
      }
      for (const o of db.orders) for (const it of o.items || []) {
        if (!productIds.has(it.productId)) errors.push(`Order ${o.id}: productId ${it.productId} inconnu`);
      }
      return ok(res, { status: 'up', links: errors, models: Object.keys(Models) });
    },
  },
};
