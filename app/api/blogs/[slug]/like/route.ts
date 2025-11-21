import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUserOrThrow } from "@/lib/current-user";

/**
 * POST /api/blogs/[slug]/like – like a blog.
 * DELETE /api/blogs/[slug]/like – remove a like.
 */
export async function POST(_request: NextRequest, context: { params: Promise<{ slug: string }> }) {
  try {
    const user = await getCurrentUserOrThrow();
    const { slug } = await context.params;

    const blog = await prisma.blog.findUnique({ where: { slug } });
    if (!blog) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    await prisma.like.upsert({
      where: {
        userId_blogId: {
          userId: user.id,
          blogId: blog.id,
        },
      },
      update: {},
      create: {
        userId: user.id,
        blogId: blog.id,
      },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    console.error("Failed to like blog", error);
    return NextResponse.json({ error: "Failed to like blog" }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, context: { params: Promise<{ slug: string }> }) {
  try {
    const user = await getCurrentUserOrThrow();
    const { slug } = await context.params;

    const blog = await prisma.blog.findUnique({ where: { slug } });
    if (!blog) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    await prisma.like.deleteMany({
      where: {
        userId: user.id,
        blogId: blog.id,
      },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    console.error("Failed to unlike blog", error);
    return NextResponse.json({ error: "Failed to unlike blog" }, { status: 500 });
  }
}
