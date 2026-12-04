import { execSync } from 'node:child_process';
import pg from 'pg';

const databaseUrl = 'postgresql://postgres:pass123@localhost:5434/postgres';

execSync('docker-compose up -d test-db', { stdio: 'inherit' });
await waitForPostgres(databaseUrl);

execSync('npx prisma migrate deploy --config prisma7.config.ts', {
  stdio: 'inherit',
  env: { ...process.env, DATABASE_URL: databaseUrl },
});

async function waitForPostgres(connectionString) {
  const deadline = Date.now() + 30_000;

  while (Date.now() < deadline) {
    const client = new pg.Client({ connectionString });
    try {
      await client.connect();
      await client.query('SELECT 1');
      await client.end();
      return;
    } catch {
      await client.end().catch(() => {});
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }

  throw new Error('Timed out waiting for the test database on port 5434');
}
