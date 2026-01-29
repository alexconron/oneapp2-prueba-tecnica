import Database from "better-sqlite3";

const dbPath = process.env.DATABASE_PATH || "./data/app.db";
const db = new Database(dbPath, { verbose: console.log });

db.pragma("journal_mode = WAL");

export default db;
