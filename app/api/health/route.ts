import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

/**
 * GET /api/health – Health check endpoint for monitoring application status.
 */
export async function GET() {
  try {
    // Check database connectivity
    await prisma.$queryRaw`SELECT 1`;
    
    return NextResponse.json({ 
      status: "ok", 
      timestamp: new Date().toISOString(),
      database: "connected"
    });
  } catch (error) {
    console.error("Health check failed", error);
    return NextResponse.json({ 
      status: "error", 
      timestamp: new Date().toISOString(),
      error: "Database connection failed"
    }, { status: 503 });
  }
}