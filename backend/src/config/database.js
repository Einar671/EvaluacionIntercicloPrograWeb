const path = require('node:path');
const fs = require('node:fs');
const Database = require('better-sqlite3');

const configuredPath = process.env.DATABASE_PATH || '../database/vehiculos.sqlite';
const databasePath = path.resolve(__dirname, '../../', configuredPath);
fs.mkdirSync(path.dirname(databasePath), { recursive: true });

const db = new Database(databasePath);
db.pragma('foreign_keys = ON');
db.pragma('journal_mode = WAL');
db.exec(`
  CREATE TABLE IF NOT EXISTS vehiculos (
    placa TEXT PRIMARY KEY,
    propietario TEXT NOT NULL,
    marca TEXT NOT NULL,
    fabricacion INTEGER NOT NULL,
    valor_comercial REAL NOT NULL CHECK (valor_comercial >= 0),
    impuesto REAL NOT NULL CHECK (impuesto >= 0),
    codigo_revision TEXT NOT NULL,
    creado_en TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`);

module.exports = db;
