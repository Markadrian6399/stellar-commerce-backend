import { readFileSync } from "fs";
import { join } from "path";
import pool from "../config/database";
import { logger } from "../utils/logger";
import dotenv from "dotenv";

dotenv.config();

async function migrate() {
  try {
    logger.info("Starting database migration...");

    // Read schema from contract repo
    const schemaPath = join(__dirname, "../../../stellar-commerce-contract/db/schema.sql");
    const schema = readFileSync(schemaPath, "utf-8");

    // Execute schema
    await pool.query(schema);

    logger.info("Database migration completed successfully");
    process.exit(0);
  } catch (error) {
    logger.error("Migration failed", error);
    process.exit(1);
  }
}

migrate();
