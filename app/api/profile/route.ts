import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getCurrentUserOrThrow } from "@/lib/current-user";

const updateProfileSchema = z.object({
  displayName: z.string().max(80).nullable(),
  bio: z.string().max(500).nullable(),
  websiteUrl: z.string().url().max(200).nullable().or(z.literal("")).transform((value) =>
    value === "" ? null : value,
  ),
  xHandle: z.string().max(80).nullable(),
});

/**
 * GET /api/profile – return the current user's profile.
 */
export async function GET() {
  try {
    const user = await getCurrentUserOrThrow();

    const profile = await prisma.user.findUnique({
      where: { id: user.id },
      select: {
        displayName: true,
        bio: true,
        websiteUrl: true,
        xHandle: true,
      },
    });

    return NextResponse.json(profile);
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    console.error("Failed to fetch profile", error);
    return NextResponse.json({ error: "Failed to fetch profile" }, { status: 500 });
  }
}

/**
 * PUT /api/profile – update the current user's profile.
 */
export async function PUT(request: Request) {
  try {
    const user = await getCurrentUserOrThrow();
    const json = await request.json();
    const parsed = updateProfileSchema.parse(json);

    const updated = await prisma.user.update({
      where: { id: user.id },
      data: parsed,
      select: {
        displayName: true,
        bio: true,
        websiteUrl: true,
        xHandle: true,
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid request", details: error.flatten() },
        { status: 400 },
      );
    }

    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    console.error("Failed to update profile", error);
    return NextResponse.json({ error: "Failed to update profile" }, { status: 500 });
  }
}
