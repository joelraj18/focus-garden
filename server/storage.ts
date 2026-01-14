import { type FocusSession, type InsertFocusSession, focusSessions } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getSessions(): Promise<FocusSession[]>;
  createSession(session: InsertFocusSession): Promise<FocusSession>;
}

export class DatabaseStorage implements IStorage {
  async getSessions(): Promise<FocusSession[]> {
    return await db.select().from(focusSessions).orderBy(desc(focusSessions.completedAt));
  }

  async createSession(insertSession: InsertFocusSession): Promise<FocusSession> {
    const [session] = await db
      .insert(focusSessions)
      .values(insertSession)
      .returning();
    return session;
  }
}

export const storage = new DatabaseStorage();
