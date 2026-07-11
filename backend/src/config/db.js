const { Pool } = require('pg');
require('dotenv').config();
console.log({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});
// Prefer a single DATABASE_URL if provided, otherwise fall back to discrete fields.
const pool = process.env.DATABASE_URL
  ? new Pool({ connectionString: process.env.DATABASE_URL })
  : new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  });

pool.on('connect', () => {
  console.log('PostgreSQL pool: new client connected');
});

pool.on('error', (err) => {
  // Unexpected errors on idle clients should not crash the whole process silently.
  console.error('Unexpected error on idle PostgreSQL client', err);
  process.exit(1);
});

module.exports = pool;
