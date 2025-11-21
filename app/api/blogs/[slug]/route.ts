import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUserOrThrow } from "@/lib/current-user";
import logger from "@/lib/logger";

/**
 * GET /api/blogs/[slug] – fetch a single blog with author and aggregates.
 */
export async function GET(_request: NextRequest, context: { params: Promise<{ slug: string }> }) {
  try {
    // We don't require authentication for public blog viewing
    const { slug } = await context.params;

    const blog = await prisma.blog.findUnique({
      where: { slug },
      include: {
        author: {
          select: {
            id: true,
            displayName: true,
            imageUrl: true,
          },
        },
        _count: {
          select: { likes: true, comments: true, views: true },
        },
        comments: {
          orderBy: { createdAt: "asc" },
          include: {
            user: {
              select: { id: true, displayName: true, imageUrl: true },
            },
          },
        },
      },
    });

    if (!blog || !blog.published) {
      logger.warn("Blog not found or not published", { slug });
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    logger.info("Blog fetched successfully", { slug, blogId: blog.id });
    return NextResponse.json(blog);
  } catch (error) {
    logger.error("Failed to fetch blog", { error });
    return NextResponse.json({ error: "Failed to fetch blog" }, { status: 500 });
  }
}