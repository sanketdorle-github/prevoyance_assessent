const fs = require('fs');
const path = require('path');
const pool = require('./db');

async function initDb() {
  try {
    // Check if the 'tasks' table exists
    const res = await pool.query(`
      SELECT EXISTS (
        SELECT FROM pg_tables
        WHERE schemaname = 'public'
        AND tablename  = 'tasks'
      );
    `);
    
    const tableExists = res.rows[0].exists;
    if (!tableExists) {
      console.log('Database table "tasks" does not exist. Initializing database schema...');
      const schemaPath = path.join(__dirname, '../../db/schema.sql');
      const schemaSql = fs.readFileSync(schemaPath, 'utf8');
      
      // Execute the schema script
      await pool.query(schemaSql);
      console.log('Database schema initialized successfully with seed data.');
    } else {
      console.log('Database table "tasks" already exists.');
    }
  } catch (err) {
    console.error('Failed to initialize database schema:', err);
    throw err;
  }
}

module.exports = initDb;
