import Database from "better-sqlite3";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";

let database: Database.Database | undefined;

function getDatabase() {
  if (database) return database;
  const path = process.env.CONTACT_DB_PATH || "/data/contacts.sqlite";
  mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  const connection = new Database(path, { timeout: 5000 });
  try {
    // Rollback journal: WAL is not recommended on Amvera persistent storage.
    connection.pragma("journal_mode = DELETE");
    connection.pragma("synchronous = FULL");
    connection.exec(`
      CREATE TABLE IF NOT EXISTS contact_messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL CHECK(length(name) BETWEEN 1 AND 100),
        email TEXT NOT NULL CHECK(length(email) BETWEEN 3 AND 254),
        message TEXT NOT NULL CHECK(length(message) BETWEEN 10 AND 5000),
        created_at TEXT NOT NULL
      );
    `);
    database = connection;
    return connection;
  } catch (error) {
    connection.close();
    throw error;
  }
}

export function saveContactMessage(input: { name: string; email: string; message: string }) {
  return getDatabase().prepare(
    "INSERT INTO contact_messages (name, email, message, created_at) VALUES (?, ?, ?, ?)",
  ).run(input.name, input.email, input.message, new Date().toISOString());
}
