import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getCurrentUserOrThrow } from "@/lib/current-user";
import DOMPurify from "dompurify";
import { JSDOM } from "jsdom";
import logger from "@/lib/logger";

const createCommentSchema = z.object({
  content: z.string().min(1).max(2000),
});

// Set up DOMPurify for server-side use
const window = new JSDOM("").window as any;
const purify = DOMPurify(window);

/**
 * POST /api/blogs/[slug]/comments – add a new comment.
 */
export async function POST(request: NextRequest, context: { params: Promise<{ slug: string }> }) {
  try {
    const user = await getCurrentUserOrThrow();
    const { slug } = await context.params;
    const json = await request.json();
    const parsed = createCommentSchema.parse(json);

    // Sanitize the comment content to prevent XSS
    const sanitizedContent = purify.sanitize(parsed.content);

    const blog = await prisma.blog.findUnique({ where: { slug } });
    if (!blog) {
      logger.warn("Blog not found when creating comment", { slug, userId: user.id });
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const comment = await prisma.comment.create({
      data: {
        content: sanitizedContent,
        userId: user.id,
        blogId: blog.id,
      },
      include: {
        user: {
          select: { id: true, displayName: true, imageUrl: true },
        },
      },
    });

    logger.info("Comment created successfully", { 
      commentId: comment.id, 
      blogId: blog.id, 
      userId: user.id 
    });

    return NextResponse.json(comment, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      logger.warn("Invalid comment data", { 
        error: error.flatten(), 
        userId: (await getCurrentUserOrThrow()).id 
      });
      return NextResponse.json(
        { error: "Invalid request", details: error.flatten() },
        { status: 400 },
      );
    }

    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      logger.warn("Unauthorized comment attempt", { error: error.message });
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    logger.error("Failed to create comment", { error });
    return NextResponse.json({ error: "Failed to create comment" }, { status: 500 });
  }
}