// ROUTES — 1 router par domaine, monté sur /api/* (couvre toutes les pages du site).
const { Router } = require('express');
const C = require('../controllers');
const Models = require('../models');
const { validateBody, validatePartial } = require('../middlewares/validate');

function crud(path, ctrl, Model, { prefix } = {}) {
  const r = Router();
  r.get('/', ctrl.all);
  r.get('/:id', ctrl.one);
  r.post('/', validateBody(Model), ctrl.create);
  r.put('/:id', validatePartial(Model), ctrl.update);
  r.delete('/:id', ctrl.remove);
  return { path, router: r };
}

const routes = [
  crud('/gyms', C.gyms, Models.Gym),                 // /, /admin/multisites, /a-propos, /client/*
  crud('/sports', C.sports, Models.Sport),           // /, /admin/sports
  crud('/coaches', C.coaches, Models.Coach),         // /, /admin/coaches
  crud('/products', C.products, Models.Product),     // /boutique, /produit/:id, /cart, /admin/shop
  crud('/events', C.events, Models.Event),           // /, /admin/calendar, /admin/events
  crud('/reservations', C.reservations, Models.Reservation), // /, /reservation/:id, /reservation-cart, /admin/reservations
  crud('/orders', C.orders, Models.Order),           // /checkout, /payment-success, /admin/orders
  crud('/clients', C.clients, Models.Client),        // /client/profile, /admin/clients
  crud('/members', C.members, Models.Member),        // /admin/members
  crud('/subscriptions', C.subscriptions, Models.Subscription), // /admin/subscriptions
  crud('/courses', C.courses, Models.Course),        // /admin/courses
  crud('/payments', C.payments, Models.Payment),     // /checkout, /payment-success, /admin/payments
  crud('/messages', C.messages, Models.Message),     // /contact, /admin/messages
  crud('/accounts', C.accounts, Models.Account),     // /admin/accounts
];

// Routes spéciales (auth, statistics, health, webhooks)
function specialRoutes(app) {
  app.post('/api/auth/login', C.auth.login);       // /client/login
  app.post('/api/auth/register', C.auth.register); // /client/register
  app.get('/api/statistics', C.statistics.all);    // /admin, /admin/statistics
  app.get('/api/health', C.health.check);          // vérification globale
  const W = require('../controllers/webhooks');
  app.get('/api/webhooks/stream', W.stream);       // SSE live -> le front se met à jour sans recharger
  app.post('/api/webhooks/notify', W.notify);      // vérifie collection+id puis diffuse
  app.get('/api/webhooks/status', W.status);       // vérifie qui écoute en live
}

module.exports = { routes, specialRoutes };
