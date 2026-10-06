const fs = require('fs');
const path = require('path');
const { pool } = require('./postgres');

async function runMigration() {
  const sqlPath = path.resolve(__dirname, '../../../../database/init.sql');
  console.log(`Reading SQL schema file from: ${sqlPath}`);

  if (!fs.existsSync(sqlPath)) {
    console.error(`Error: File not found at ${sqlPath}`);
    process.exit(1);
  }

  const sql = fs.readFileSync(sqlPath, 'utf8');

  try {
    console.log('Connecting to PostgreSQL database...');
    const client = await pool.connect();
    console.log('Running migration...');
    await client.query(sql);
    client.release();
    console.log('✅ PostgreSQL Schema Migration completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Migration failed:', error.message);
    process.exit(1);
  }
}

runMigration();
