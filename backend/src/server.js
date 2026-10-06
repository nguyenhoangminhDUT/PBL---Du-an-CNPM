const env = require('./infrastructure/config/env');
const createApp = require('./app');

async function startServer() {
  const { app, container } = createApp();

  // Test PostgreSQL connection
  console.log('----------------------------------------------------');
  console.log('🚀 Initializing PBL AI Quiz & Exam Platform...');
  console.log('🏛️ Architecture: Clean Architecture + Design Patterns');
  console.log('🐘 Database: PostgreSQL 16 (Relational 3NF)');
  console.log('----------------------------------------------------');

  const dbStatus = await container.postgres.checkConnection();
  if (dbStatus.connected) {
    console.log(`✅ PostgreSQL Connected successfully! [DB: ${dbStatus.database}]`);
  } else {
    console.warn(`⚠️ PostgreSQL Connection Warning: ${dbStatus.error}`);
    console.warn('👉 Tip: Start PostgreSQL using "npm run db:up" or "docker compose up -d postgres"');
  }

  const server = app.listen(env.port, () => {
    console.log(`📡 Backend Server listening on http://localhost:${env.port}`);
    console.log(`🔍 Health check: http://localhost:${env.port}/api/health`);
    console.log('----------------------------------------------------');
  });

  // Graceful shutdown
  const shutdown = async () => {
    console.log('\n🛑 Gracefully shutting down server...');
    server.close(async () => {
      await container.postgres.pool.end();
      console.log('🔌 PostgreSQL pool drained. Exiting process.');
      process.exit(0);
    });
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

startServer().catch((err) => {
  console.error('Fatal Server Startup Error:', err);
  process.exit(1);
});
