import { type FocusSession, type InsertFocusSession, focusSessions } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getSessions(): Promise<FocusSession[]>;
  createSession(session: InsertFocusSession): Promise<FocusSession>;
}

class ServiceUnavailableError extends Error {
  statusCode = 503;
  constructor(message: string) {
    super(message);
    this.name = "ServiceUnavailableError";
  }
}

function requireDb() {
  if (!db) {
    throw new ServiceUnavailableError(
      "Database is not configured. Please set DATABASE_URL.",
    );
  }
  return db;
}

export class DatabaseStorage implements IStorage {
  async getSessions(): Promise<FocusSession[]> {
    const database = requireDb();
    try {
      return await database
        .select()
        .from(focusSessions)
        .orderBy(desc(focusSessions.completedAt));
    } catch (err) {
      throw new ServiceUnavailableError("Database is unavailable.");
    }
  }

  async createSession(insertSession: InsertFocusSession): Promise<FocusSession> {
    const database = requireDb();
    try {
      const [session] = await database
        .insert(focusSessions)
        .values(insertSession)
        .returning();
      return session;
    } catch (err) {
      throw new ServiceUnavailableError("Database is unavailable.");
    }
  }
}

export const storage = new DatabaseStorage();
