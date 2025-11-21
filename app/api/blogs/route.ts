import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getCurrentUserOrThrow } from "@/lib/current-user";

const createBlogSchema = z.object({
  title: z.string().min(3).max(160),
  content: z.string().min(20),
  excerpt: z.string().max(240).optional(),
  coverImageUrl: z.string().url().optional(),
  tags: z.array(z.string().min(1).max(32)).max(10),
});

/**
 * GET /api/blogs – optional helper to fetch a list of blogs.
 */
export async function GET() {
  const blogs = await prisma.blog.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      tags: true,
      createdAt: true,
    },
    take: 50,
  });

  return NextResponse.json(blogs);
}

/**
 * POST /api/blogs – create a new blog post for the current user.
 */
export async function POST(request: Request) {
  try {
    const user = await getCurrentUserOrThrow();
    const json = await request.json();
    const parsed = createBlogSchema.parse(json);

    // Naive slug generation with collision handling.
    const baseSlug = parsed.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80);

    let slug = baseSlug || `post-${Date.now()}`;
    let counter = 1;

    // Ensure slug uniqueness.
    // In production you might want to handle this at the DB level as well.
    while (true) {
      const existing = await prisma.blog.findUnique({ where: { slug } });
      if (!existing) break;
      slug = `${baseSlug}-${counter++}`;
    }

    const blog = await prisma.blog.create({
      data: {
        title: parsed.title,
        content: parsed.content,
        excerpt: parsed.excerpt,
        coverImageUrl: parsed.coverImageUrl,
        tags: parsed.tags,
        slug,
        authorId: user.id,
        published: true,
        publishedAt: new Date(),
      },
      select: { slug: true },
    });

    return NextResponse.json(blog, { status: 201 });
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

    console.error("Failed to create blog", error);
    return NextResponse.json(
      { error: "Something went wrong creating the blog." },
      { status: 500 },
    );
  }
}
