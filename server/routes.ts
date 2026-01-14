import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.sessions.list.path, async (req, res) => {
    const sessions = await storage.getSessions();
    res.json(sessions);
  });

  app.post(api.sessions.create.path, async (req, res) => {
    try {
      const input = api.sessions.create.input.parse(req.body);
      const session = await storage.createSession(input);
      res.status(201).json(session);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.get(api.sessions.getStats.path, async (req, res) => {
    try {
      const sessions = await storage.getSessions();
      const completed = sessions.filter(s => s.status === 'completed');
      
      // Calculate streak (simplified: consecutive days with at least one session)
      let currentStreak = 0;
      if (completed.length > 0) {
          const sorted = [...completed].sort((a, b) => new Date(b.completedAt!).getTime() - new Date(a.completedAt!).getTime());
          const today = new Date().setHours(0,0,0,0);
          const lastSessionDate = new Date(sorted[0].completedAt!).setHours(0,0,0,0);
          
          if (lastSessionDate === today || lastSessionDate === today - 86400000) {
              currentStreak = 1;
              let checkDate = lastSessionDate;
              for (let i = 1; i < sorted.length; i++) {
                  const date = new Date(sorted[i].completedAt!).setHours(0,0,0,0);
                  if (date === checkDate) continue; // Same day
                  if (date === checkDate - 86400000) { // Previous day
                      currentStreak++;
                      checkDate = date;
                  } else {
                      break;
                  }
              }
          }
      }

      const stats = {
          totalFocusMinutes: completed.reduce((acc, s) => acc + s.durationMinutes, 0),
          totalSessions: completed.length,
          currentStreak,
          categoryBreakdown: completed.reduce((acc, s) => {
              acc[s.category] = (acc[s.category] || 0) + s.durationMinutes;
              return acc;
          }, {} as Record<string, number>)
      };
      res.json(stats);
    } catch (err) {
        res.status(500).json({ message: "Failed to calculate stats" });
    }
  });

  // Seed data if empty
  const sessions = await storage.getSessions();
  if (sessions.length === 0) {
      console.log("Seeding database...");
      await storage.createSession({ category: 'career', durationMinutes: 45, status: 'completed', cupType: 'medium' });
      await storage.createSession({ category: 'health', durationMinutes: 30, status: 'completed', cupType: 'medium' });
      await storage.createSession({ category: 'home', durationMinutes: 15, status: 'completed', cupType: 'small' });
      await storage.createSession({ category: 'career', durationMinutes: 60, status: 'completed', cupType: 'tall_gold' });
      await storage.createSession({ category: 'career', durationMinutes: 10, status: 'abandoned' });
  }

  return httpServer;
}
