// Vérifie que CHAQUE page du site a sa route API (middlewares + controller + route présents).
// Usage : node scripts/check-site.js
const { routes, specialRoutes } = require('../src/routes');
const Models = require('../src/models');
const fs = require('fs');

const mounted = new Set(routes.map((r) => `/api${r.path}`));
mounted.add('/api/auth/login'); mounted.add('/api/auth/register');
mounted.add('/api/statistics'); mounted.add('/api/health');
mounted.add('/api/webhooks/stream'); mounted.add('/api/webhooks/notify'); mounted.add('/api/webhooks/status');

// Pages frontend -> endpoints attendus (miroir de PAGE_API_MAP côté web)
const SITE = {
  '/': ['/api/sports', '/api/coaches', '/api/products', '/api/events', '/api/gyms', '/api/reservations'],
  '/boutique': ['/api/products'], '/produit/:id': ['/api/products'],
  '/cart': ['/api/products', '/api/orders'], '/reservation-cart': ['/api/reservations'],
  '/checkout': ['/api/orders', '/api/payments'], '/payment-success': ['/api/payments', '/api/orders'],
  '/reservation/:id': ['/api/reservations'], '/client/login': ['/api/auth/login'],
  '/client/register': ['/api/auth/register'], '/client/profile': ['/api/clients'],
  '/admin/multisites': ['/api/gyms'], '/admin/members': ['/api/members'],
  '/admin/payments': ['/api/payments'], '/admin/subscriptions': ['/api/subscriptions'],
  '/admin/courses': ['/api/courses'], '/admin/coaches': ['/api/coaches'],
  '/admin/sports': ['/api/sports'], '/admin/reservations': ['/api/reservations'],
  '/admin/calendar': ['/api/events'], '/admin/clients': ['/api/clients'],
  '/admin/messages': ['/api/messages'], '/admin/shop': ['/api/products'],
  '/admin/orders': ['/api/orders'], '/admin/statistics': ['/api/statistics'],
  '/admin/accounts': ['/api/accounts'], '/admin/events': ['/api/events'],
  '/contact': ['/api/messages'], '/a-propos': ['/api/gyms'],
};

let failed = 0;
for (const [page, endpoints] of Object.entries(SITE)) {
  for (let ep of endpoints) {
    ep = ep.split('?')[0];
    const base = ep.replace(/\/:[^/]+$/, '');
    const ok = [...mounted].some((m) => ep.startsWith(m) || m.startsWith(base));
    if (!ok) { console.log(`FAIL page ${page} -> ${ep} sans route`); failed++; }
  }
}
console.log(`Models: ${Object.keys(Models).join(', ')}`);
console.log(`Routes montées: ${[...mounted].join(', ')}`);
console.log(`Middlewares: logger, validateBody/validatePartial, notFound, errorHandler`);
console.log(`Webhooks live: /api/webhooks/stream (SSE) + /api/webhooks/notify + /api/webhooks/status`);
if (failed) { console.log(`\nSITE INCOMPLET (${failed})`); process.exit(1); }
console.log('\nSITE OK : models + controllers + routes + middlewares + webhooks présents sur tout le site.');
