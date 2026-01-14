import { z } from 'zod';
import { insertSessionSchema, focusSessions } from './schema';

export const errorSchemas = {
  validation: z.object({ message: z.string(), field: z.string().optional() }),
  notFound: z.object({ message: z.string() }),
  internal: z.object({ message: z.string() }),
};

export const api = {
  sessions: {
    list: {
      method: 'GET' as const,
      path: '/api/sessions',
      responses: {
        200: z.array(z.custom<typeof focusSessions.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/sessions',
      input: insertSessionSchema,
      responses: {
        201: z.custom<typeof focusSessions.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    getStats: {
      method: 'GET' as const,
      path: '/api/stats',
      responses: {
        200: z.object({
          totalFocusMinutes: z.number(),
          totalSessions: z.number(),
          currentStreak: z.number(),
          categoryBreakdown: z.record(z.number())
        })
      }
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
