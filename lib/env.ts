import { z } from "zod";

/**
 * Environment variable validation schema.
 * Ensures all required environment variables are present and correctly typed
 * before the application starts.
 */

const envSchema = z.object({
  // Database - For Neon with connection pooling, use a pooled connection string
  // that includes `-pooler` in the hostname for production
  DATABASE_URL: z.string().url().min(1),
  
  // Clerk Authentication
  NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: z.string().min(1),
  CLERK_SECRET_KEY: z.string().min(1),
  
  // Clerk URLs
  NEXT_PUBLIC_CLERK_SIGN_IN_URL: z.string().min(1),
  NEXT_PUBLIC_CLERK_SIGN_UP_URL: z.string().min(1),
  NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL: z.string().min(1),
  NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL: z.string().min(1),
  
  // Node environment
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
});

// Parse and validate environment variables
const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error("❌ Invalid environment variables:", parsedEnv.error.flatten().fieldErrors);
  throw new Error("Failed to validate environment variables");
}

export const env = parsedEnv.data;