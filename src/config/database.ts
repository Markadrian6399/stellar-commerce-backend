import { Pool } from "pg";
import { logger } from "../utils/logger";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

pool.on("error", (err) => {
  logger.error("Unexpected database error", err);
});

export async function query<T = any>(
  text: string,
  params?: any[]
): Promise<T[]> {
  const start = Date.now();
  try {
    const result = await pool.query(text, params);
    const duration = Date.now() - start;
    logger.debug("Executed query", { text, duration, rows: result.rowCount });
    return result.rows;
  } catch (error) {
    logger.error("Database query error", { text, error });
    throw error;
  }
}

export async function getClient() {
  return pool.connect();
}

export default pool;
