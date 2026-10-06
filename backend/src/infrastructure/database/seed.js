const fs = require('fs');
const path = require('path');
const { pool } = require('./postgres');

async function runSeed() {
  const sqlPath = path.resolve(__dirname, '../../../../database/seed.sql');
  console.log(`Reading SQL seed file from: ${sqlPath}`);

  if (!fs.existsSync(sqlPath)) {
    console.error(`Error: File not found at ${sqlPath}`);
    process.exit(1);
  }

  const sql = fs.readFileSync(sqlPath, 'utf8');

  try {
    console.log('Connecting to PostgreSQL database...');
    const client = await pool.connect();
    console.log('Running seed data insertion...');
    await client.query(sql);
    client.release();
    console.log('✅ PostgreSQL Seed Data inserted successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
}

runSeed();
