import 'dotenv/config';

/** @type { import("drizzle-kit").Config } */
export default {
  schema: "./src/lib/schema.js", // <-- FIX THIS LINE
  out: "./drizzle",
  driver: 'pg',
  dbCredentials: {
    connectionString: process.env.DATABASE_URL,
  }
};