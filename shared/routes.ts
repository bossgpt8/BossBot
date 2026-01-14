import { z } from "zod";

export const api = {
  pairing: {
    generate: {
      method: "POST" as const,
      path: "/api/pairing/generate",
      input: z.object({
        phoneNumber: z.string().min(10),
      }),
      responses: {
        200: z.object({
          code: z.string(),
        }),
        400: z.object({ message: z.string() }),
        500: z.object({ message: z.string() }),
      },
    },
    status: {
      method: "GET" as const,
      path: "/api/pairing/status",
      responses: {
        200: z.object({
          connected: z.boolean(),
          user: z.any().optional(),
        }),
      },
    },
  },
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
