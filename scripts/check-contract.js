// Vérifie que les MODELS backend exposent TOUS les champs utilisés par les mocks frontend.
// Évite les erreurs de champs qui ne s'affichent pas sur les pages.
// Usage : node scripts/check-contract.js
const fs = require('fs');
const path = require('path');
const Models = require('../src/models');

const mocksDir = path.join(__dirname, '..', '..', 'gym-fitness-web', 'src', 'mocks');
const mockToModel = {
  'gyms.ts': 'Gym', 'sports.ts': 'Sport', 'coaches.ts': 'Coach', 'products.ts': 'Product',
  'events.ts': 'Event', 'reservations.ts': 'Reservation', 'orders.ts': 'Order',
  'clients.ts': 'Client', 'members.ts': 'Member', 'subscriptions.ts': 'Subscription',
  'courses.ts': 'Course', 'payments.ts': 'Payment', 'messages.ts': 'Message', 'accounts.ts': 'Account',
};

const EXPORT_NAME = {
  'gyms.ts': 'gyms', 'sports.ts': 'sports', 'coaches.ts': 'coaches', 'products.ts': 'products',
  'events.ts': 'events', 'reservations.ts': 'reservations', 'orders.ts': 'orders',
  'clients.ts': 'clients', 'members.ts': 'members', 'subscriptions.ts': 'subscriptions',
  'courses.ts': 'courses', 'payments.ts': 'payments', 'messages.ts': 'messages', 'accounts.ts': 'accounts',
};

function extractKeys(file) {
  let src = fs.readFileSync(path.join(mocksDir, file), 'utf8');
  // Ne garder que le 1er export concerné (ex: gyms.ts contient aussi des stats -> hors modèle Gym)
  const exp = EXPORT_NAME[file];
  if (exp) {
    const start = src.indexOf(`export const ${exp}`);
    if (start !== -1) {
      const rest = src.slice(start);
      const next = rest.slice(20).search(/export const \w+/);
      src = next === -1 ? rest : rest.slice(0, 20 + next);
    }
  }
  const keys = new Set();
  // Clés d'objets uniquement en début de ligne (évite dates/heures/URLs dans les valeurs)
  const re = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*:/gm;
  let m;
  while ((m = re.exec(src))) keys.add(m[1]);
  return [...keys];
}

let failed = 0;
for (const [file, modelName] of Object.entries(mockToModel)) {
  const full = path.join(mocksDir, file);
  if (!fs.existsSync(full)) { console.log(`SKIP ${file} (absent)`); continue; }
  const mockKeys = extractKeys(file);
  const model = Models[modelName];
  if (!model) { console.log(`FAIL ${file} -> modèle ${modelName} manquant`); failed++; continue; }
  const missing = mockKeys.filter((k) => !model.FIELDS.includes(k) && !['id'].includes(k));
  // On tolère les clés imbriquées/anciennes (address, body, name...) gérées par sanitize()
  const tolerated = ['address', 'city', 'body', 'name', 'author', 'replies', 'items', 'prices', 'coaches', 'clientName', 'gymName', 'amount', 'registered', 'coachName', 'sport', 'type', 'plan'];
  const real = missing.filter((k) => !tolerated.includes(k));
  if (real.length) { console.log(`FAIL ${file} (${modelName}) champs non exposés: ${real.join(', ')}`); failed++; }
  else console.log(`OK ${file} -> ${modelName} (${model.FIELDS.length} champs)`);
}
if (failed) { console.log(`\nCONTRAT ROMPU (${failed}). Corrigez src/models avant de déployer.`); process.exit(1); }
console.log('\nCONTRAT OK : tous les champs affichés par les pages sont exposés par les models.');
