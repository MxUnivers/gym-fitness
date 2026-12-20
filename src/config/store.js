// Store en mémoire + persistance fichier data/db.json (remplaçable par Mongo/Supabase sans toucher controllers/routes).
// - Au démarrage : charge data/db.json s'il existe, sinon seed.
// - Après chaque mutation CRUD : saveDb() réécrit le fichier -> base toujours à portée de main.
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', '..', 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const seed = require('./seed');

function loadFromFile() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch (e) {
    console.error('[DB] lecture db.json impossible, seed utilisé:', e.message);
  }
  return null;
}

const db = {};
const persisted = loadFromFile();
const source = persisted || seed;
for (const [key, value] of Object.entries(source)) {
  db[key] = JSON.parse(JSON.stringify(value));
}
// Ajoute les collections du seed manquantes dans un vieux db.json (évolution de schéma sans perte)
for (const [key, value] of Object.entries(seed)) {
  if (!db[key]) db[key] = JSON.parse(JSON.stringify(value));
}

function getCollection(name) {
  if (!db[name]) throw new Error(`Collection inconnue: ${name}`);
  return db[name];
}

// Écrit tout le db dans data/db.json (créé si absent). Retourne le chemin.
function saveDb(file = DB_FILE) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(db, null, 2), 'utf8');
  return file;
}

// Réinitialise depuis le seed (en mémoire + fichier).
function resetDb() {
  for (const [key, value] of Object.entries(seed)) {
    db[key] = JSON.parse(JSON.stringify(value));
  }
  return saveDb();
}

// Remplace le db par un objet validé (import CLI) puis persiste.
function replaceDb(obj) {
  if (!obj || typeof obj !== 'object') throw new Error('Import invalide : JSON objet attendu');
  for (const key of Object.keys(obj)) {
    if (!Array.isArray(obj[key])) throw new Error(`Import invalide : "${key}" doit être un tableau`);
  }
  for (const key of Object.keys(db)) delete db[key];
  for (const [key, value] of Object.entries(obj)) db[key] = value;
  return saveDb();
}

module.exports = { db, getCollection, saveDb, resetDb, replaceDb, DB_FILE, DATA_DIR };
