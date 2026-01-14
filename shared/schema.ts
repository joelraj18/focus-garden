import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const focusSessions = pgTable("focus_sessions", {
  id: serial("id").primaryKey(),
  category: text("category").notNull(), // 'career', 'health', 'home'
  durationMinutes: integer("duration_minutes").notNull(),
  status: text("status").notNull(), // 'completed', 'abandoned'
  cupType: text("cup_type"), // 'small', 'medium', 'tall_gold', 'legendary'
  completedAt: timestamp("completed_at").defaultNow(),
  notes: text("notes"),
});

export const insertSessionSchema = createInsertSchema(focusSessions).omit({
  id: true,
  completedAt: true
});

export type FocusSession = typeof focusSessions.$inferSelect;
export type InsertFocusSession = z.infer<typeof insertSessionSchema>;

export type CreateSessionRequest = InsertFocusSession;
export type SessionResponse = FocusSession;
