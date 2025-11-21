import { PrismaClient } from "@/app/generated/prisma/client";
import { env } from "@/lib/env";

// Augment the global object to avoid creating multiple PrismaClient instances in dev.
declare global {
  // Using `var` here ensures the global is re-assignable in development.
  // This pattern avoids creating multiple PrismaClient instances when hot reloading.
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

const createPrismaClient = (): PrismaClient => {
  const connectionString = env.DATABASE_URL;

  if (!connectionString) {
    // Failing fast here makes configuration errors obvious during development.
    throw new Error("DATABASE_URL is not set. Please configure your database connection string.");
  }

  // Prisma 7 reads its connection configuration via prisma.config.ts and environment
  // variables. We only validate that a URL is present at runtime.
  const Client = PrismaClient as unknown as { new (): PrismaClient };
  return new Client();
};

export const prisma: PrismaClient = globalThis.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalThis.prisma = prisma;
}