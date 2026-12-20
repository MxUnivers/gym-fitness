// CLI base de données — toujours à portée de main via cmd.
// Usage :
//   node scripts/db.js status                    -> infos : collections, totaux, fichier db.json
//   node scripts/db.js export [fichier]          -> récupère/dump la base (défaut: backups/db-<date>.json)
//   node scripts/db.js import <fichier>          -> restaure la base depuis un dump
//   node scripts/db.js seed                      -> réinitialise depuis le seed (avec sauvegarde auto)
//   node scripts/db.js verify [--json]           -> vérification données liées : info + détail par liaison
//   node scripts/db.js webhook-test <collection> [action] [id]  -> vérifie le live sans recharger (POST /api/webhooks/notify)
const fs = require('fs');
const path = require('path');

const API_URL = process.env.API_URL || 'http://localhost:4000';

function loadDb() {
  const { db } = require('../src/config/store');
  return db;
}

function stamp() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`;
}

function cmdStatus() {
  const { db, DB_FILE } = require('../src/config/store');
  const exists = fs.existsSync(DB_FILE);
  const size = exists ? fs.statSync(DB_FILE).size : 0;
  console.log(`Fichier : ${DB_FILE} ${exists ? `(${size} octets)` : '(absent -> seed en mémoire)'}`);
  let total = 0;
  for (const [k, v] of Object.entries(db)) {
    console.log(`  - ${k}: ${v.length}`);
    total += v.length;
  }
  console.log(`Total documents : ${total}`);
}

function cmdExport(file) {
  const { db } = require('../src/config/store');
  const out = file || path.join(__dirname, '..', 'backups', `db-${stamp()}.json`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify(db, null, 2), 'utf8');
  console.log(`Base récupérée -> ${out} (${fs.statSync(out).size} octets)`);
}

function cmdImport(file) {
  if (!file || !fs.existsSync(file)) {
    console.error('Usage : node scripts/db.js import <fichier.json>');
    process.exit(1);
  }
  const obj = JSON.parse(fs.readFileSync(file, 'utf8'));
  const { replaceDb } = require('../src/config/store');
  const Models = require('../src/models');
  // Valide chaque document avec son MODEL (sanitize) avant de remplacer
  const byCollection = {
    gyms: 'Gym', sports: 'Sport', coaches: 'Coach', products: 'Product', events: 'Event',
    reservations: 'Reservation', orders: 'Order', clients: 'Client', members: 'Member',
    subscriptions: 'Subscription', courses: 'Course', payments: 'Payment',
    messages: 'Message', accounts: 'Account',
  };
  const clean = {};
  for (const [col, docs] of Object.entries(obj)) {
    const model = Models[byCollection[col]];
    clean[col] = model ? docs.map((d) => model.sanitize(d)) : docs;
  }
  const saved = replaceDb(clean);
  console.log(`Base restaurée depuis ${file} -> ${saved}`);
}

function cmdSeed() {
  const { resetDb } = require('../src/config/store');
  const saved = resetDb();
  console.log(`Base réinitialisée (seed) -> ${saved}`);
}

// Vérification données liées : info (résumé) + détail (chaque liaison rompue avec collection/id/champ/valeur).
function verifyLinks(db) {
  const details = [];
  const sportNames = new Set((db.sports || []).map((s) => s.name));
  const gymNames = new Set((db.gyms || []).map((g) => g.name));
  const productIds = new Set((db.products || []).map((p) => p.id));
  const memberIds = new Set((db.members || []).map((m) => m.id));
  const coachNames = new Set((db.coaches || []).map((c) => `${c.firstName} ${c.lastName}`));

  for (const r of db.reservations || []) {
    if (r.sport && !sportNames.has(r.sport)) details.push({ collection: 'reservations', id: r.id, champ: 'sport', valeur: r.sport, attendu: 'nom présent dans sports' });
    if (r.site && !gymNames.has(r.site)) details.push({ collection: 'reservations', id: r.id, champ: 'site', valeur: r.site, attendu: 'nom présent dans gyms' });
  }
  for (const o of db.orders || []) {
    for (const it of o.items || []) {
      if (!productIds.has(it.productId)) details.push({ collection: 'orders', id: o.id, champ: 'items.productId', valeur: it.productId, attendu: 'id présent dans products' });
    }
  }
  for (const s of db.subscriptions || []) {
    if (s.memberId && !memberIds.has(s.memberId)) details.push({ collection: 'subscriptions', id: s.id, champ: 'memberId', valeur: s.memberId, attendu: 'id présent dans members' });
  }
  for (const c of db.courses || []) {
    if (c.coach && ![...coachNames].some((n) => n.includes(c.coach.split(' ')[0]))) details.push({ collection: 'courses', id: c.id, champ: 'coach', valeur: c.coach, attendu: 'coach présent dans coaches' });
    if (c.gym && !gymNames.has(c.gym)) details.push({ collection: 'courses', id: c.id, champ: 'gym', valeur: c.gym, attendu: 'nom présent dans gyms' });
  }
  for (const p of db.payments || []) {
    if (p.memberId && !memberIds.has(p.memberId)) details.push({ collection: 'payments', id: p.id, champ: 'memberId', valeur: p.memberId, attendu: 'id présent dans members' });
  }
  return details;
}

function cmdVerify(asJson) {
  const db = loadDb();
  const details = verifyLinks(db);
  const info = {
    collections: Object.fromEntries(Object.entries(db).map(([k, v]) => [k, v.length])),
    liaisonsVerifiees: ['reservations.sport->sports', 'reservations.site->gyms', 'orders.items.productId->products', 'subscriptions.memberId->members', 'courses.coach->coaches', 'courses.gym->gyms', 'payments.memberId->members'],
    rompues: details.length,
  };
  if (asJson) {
    console.log(JSON.stringify({ info, details }, null, 2));
  } else {
    console.log(`Liaisons vérifiées : ${info.liaisonsVerifiees.join(', ')}`);
    console.log(`Rompues : ${details.length}`);
    for (const d of details) {
      console.log(`  - [${d.collection}] ${d.id} : champ "${d.champ}" = "${d.valeur}" (${d.attendu})`);
    }
    if (!details.length) console.log('Données bien liées ✔ (info + détail OK)');
  }
  if (details.length) process.exitCode = 1;
}

async function cmdWebhookTest(collection, action = 'notify', id) {
  if (!collection) {
    console.error('Usage : node scripts/db.js webhook-test <collection> [action] [id]');
    process.exit(1);
  }
  const body = { collection, action };
  if (id !== undefined) body.id = isNaN(Number(id)) ? id : Number(id);
  console.log(`POST ${API_URL}/api/webhooks/notify`, body);
  console.log('(Le serveur doit tourner : npm start. Le front abonné en SSE reçoit et recharge SANS recharger la page.)');
  const res = await fetch(`${API_URL}/api/webhooks/notify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const json = await res.json();
  console.log(`HTTP ${res.status}`, JSON.stringify(json, null, 2));
  if (!res.ok) process.exit(1);
}

async function main() {
  const [cmd, a, b, c] = process.argv.slice(2);
  switch (cmd) {
    case 'status': return cmdStatus();
    case 'export': return cmdExport(a);
    case 'import': return cmdImport(a);
    case 'seed': return cmdSeed();
    case 'verify': return cmdVerify(a === '--json' || b === '--json');
    case 'webhook-test': return await cmdWebhookTest(a, b, c);
    default:
      console.log(`Usage :
  node scripts/db.js status
  node scripts/db.js export [fichier]
  node scripts/db.js import <fichier>
  node scripts/db.js seed
  node scripts/db.js verify [--json]
  node scripts/db.js webhook-test <collection> [action] [id]`);
      process.exit(1);
  }
}

main().catch((e) => { console.error(e.message); process.exit(1); });
