import "dotenv/config";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";

const { Pool } = pg;

const databaseUrl = process.env.DATABASE_URL;

export const pool = databaseUrl
  ? new Pool({
      connectionString: databaseUrl,
      // Fail fast if Neon is unreachable (prevents long hangs on cold boot).
      connectionTimeoutMillis: 5_000,
      // Reasonable defaults for a small service.
      idleTimeoutMillis: 30_000,
      max: 10,
    })
  : null;
export const db: NodePgDatabase<typeof schema> | null = pool ? drizzle(pool, { schema }) : null;

/**
 * Best-effort health check that should never throw.
 * Returns `true` if a simple query succeeded, otherwise `false`.
 */
export async function checkDbConnection(): Promise<boolean> {
  if (!pool) return false;
  try {
    await pool.query("select 1");
    return true;
  } catch {
    return false;
  }
}

if (pool) {
  pool.on("error", (err) => {
    // Do not crash the server on unexpected idle client errors.
    console.error("[db] pool error", err);
  });
}
