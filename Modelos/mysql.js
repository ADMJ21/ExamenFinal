const mysql = require('mysql2/promise');

// Asumimos variables de entorno: DB_HOST, DB_USER, DB_PASSWORD, DB_NAME
// Si no están definidas, se usan valores por defecto locales.
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'examenfinal',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;
