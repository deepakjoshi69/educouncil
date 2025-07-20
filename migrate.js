import { drizzle } from 'drizzle-orm/postgres-js';
import { migrate } from 'drizzle-orm/postgres-js/migrator';
import postgres from 'postgres';
import dotenv from 'dotenv'; // Import the full dotenv package

// Tell dotenv to load the .env.local file
dotenv.config({ path: '.env.local' });
const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL environment variable is not set.");
}

const migrationClient = postgres(connectionString, { max: 1 });

async function runMigrations() {
  console.log("⏳ Running migrations...");

  const db = drizzle(migrationClient);
  await migrate(db, { migrationsFolder: './drizzle' });

  console.log("✅ Migrations completed!");

  await migrationClient.end();
  process.exit(0);
}

runMigrations().catch(err => {
  console.error("❌ Migration failed:", err);
  process.exit(1);
});