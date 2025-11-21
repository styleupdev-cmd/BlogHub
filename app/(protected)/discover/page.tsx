import Link from "next/link";
import { prisma } from "@/lib/db";

/**
 * Discover page – shows a feed of published blogs.
 * This is implemented as a server component for fast, SEO-friendly rendering.
 */
export default async function DiscoverPage() {
  const blogs = await prisma.blog.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    include: {
      author: true,
      _count: {
        select: { likes: true, comments: true, views: true },
      },
    },
    take: 24,
  });

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Discover blogs
          </h1>
          <p className="text-xs text-muted sm:text-sm">
            A curated feed of what creators are publishing on BlogHub.
          </p>
        </div>
        <Link href="/create" className="btn-primary text-xs">
          Write a new post
        </Link>
      </header>

      {blogs.length === 0 ? (
        <p className="text-sm text-muted">
          No posts yet. Be the first to publish something great.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog: (typeof blogs)[number]) => (
            <article key={blog.id} className="card-surface flex flex-col p-4">
              <div className="flex-1 space-y-2">
                <Link
                  href={`/blogs/${blog.slug}`}
                  className="text-sm font-semibold text-slate-950 hover:underline"
                >
                  {blog.title}
                </Link>
                {blog.excerpt && (
                  <p className="line-clamp-3 text-xs text-muted">
                    {blog.excerpt}
                  </p>
                )}
                {blog.tags.length > 0 && (
                  <div className="mt-1 flex flex-wrap gap-1">
                    {blog.tags.map((tag: string) => (
                      <span
                        key={tag}
                        className="rounded-full bg-accent-muted/70 px-2 py-0.5 text-[10px] font-medium text-accent"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <footer className="mt-4 flex items-center justify-between text-[11px] text-muted">
                <span>{blog.author.displayName ?? "Unknown author"}</span>
                <span>
                  {blog._count.views} views · {blog._count.likes} likes ·
                  {" "}
                  {blog._count.comments} comments
                </span>
              </footer>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
