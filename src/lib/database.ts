import { isTauri } from "@tauri-apps/api/core";
import Database from "@tauri-apps/plugin-sql";
import type { DatabaseStatus } from "../types/domain";

let databasePromise: Promise<Database> | null = null;

export async function getDatabase(): Promise<Database> {
  if (!isTauri()) throw new Error("The local SQLite database is available in the desktop app.");
  if (!databasePromise) {
    databasePromise = Database.load("sqlite:instagram_archive.db").catch((error: unknown) => {
      databasePromise = null;
      throw error;
    });
  }
  return databasePromise;
}

export async function inspectDatabase(): Promise<DatabaseStatus> {
  if (!isTauri()) return { mode: "browser", message: "Browser preview — launch the desktop app for local SQLite." };
  try {
    const database = await getDatabase();
    const rows = await database.select<Array<{ count: number }>>("SELECT COUNT(*) AS count FROM archives");
    return { mode: "connected", message: "Local SQLite database connected", archiveCount: rows[0]?.count ?? 0 };
  } catch (error) {
    return { mode: "error", message: error instanceof Error ? error.message : "Unable to connect to the local database." };
  }
}
