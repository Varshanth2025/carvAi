import { PrismaClient } from "@prisma/client";

// Reuse a single PrismaClient instance across Next.js hot reloads in development
export const db = globalThis.prisma || new PrismaClient();
if (process.env.NODE_ENV !== "production") {
  globalThis.prisma = db;
}
