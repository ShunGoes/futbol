import "server-only";
import postgres from "postgres";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error(
    "DATABASE_URL is missing. Add it to .env.local in the project root.",
  );
}

export const sql = postgres(databaseUrl, {
  prepare: false,
});
