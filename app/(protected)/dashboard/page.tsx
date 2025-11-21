import { prisma } from "@/lib/db";
import { getCurrentUserOrThrow } from "@/lib/current-user";

/**
 * Dashboard page – shows per-user overview stats and top posts.
 */
export default async function DashboardPage() {
  const user = await getCurrentUserOrThrow();

  const [aggregates, topPosts] = await Promise.all([
    prisma.blog.aggregate({
      where: { authorId: user.id },
      _count: true,
    }),
    prisma.blog.findMany({
      where: { authorId: user.id },
      orderBy: { createdAt: "desc" },
      include: {
        _count: {
          select: { likes: true, comments: true, views: true },
        },
      },
      take: 5,
    }),
  ]);

  const totalBlogs = (aggregates._count as number) ?? 0;

  // Aggregate views/likes/comments across the fetched posts.
  const totals = { views: 0, likes: 0, comments: 0 };
  for (const blog of topPosts) {
    totals.views += blog._count.views;
    totals.likes += blog._count.likes;
    totals.comments += blog._count.comments;
  }

  return (
    <div className="space-y-8">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-950">
          Dashboard
        </h1>
        <p className="text-xs text-muted sm:text-sm">
          A quick overview of how your writing is performing on BlogHub.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card-surface p-4">
          <p className="text-[11px] uppercase tracking-wide text-muted">
            Total posts
          </p>
          <p className="mt-2 text-2xl font-semibold text-slate-950">
            {totalBlogs}
          </p>
        </div>
        <div className="card-surface p-4">
          <p className="text-[11px] uppercase tracking-wide text-muted">
            Total views
          </p>
          <p className="mt-2 text-2xl font-semibold text-slate-950">
            {totals.views}
          </p>
        </div>
        <div className="card-surface p-4">
          <p className="text-[11px] uppercase tracking-wide text-muted">
            Total likes
          </p>
          <p className="mt-2 text-2xl font-semibold text-slate-950">
            {totals.likes}
          </p>
        </div>
        <div className="card-surface p-4">
          <p className="text-[11px] uppercase tracking-wide text-muted">
            Total comments
          </p>
          <p className="mt-2 text-2xl font-semibold text-slate-950">
            {totals.comments}
          </p>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900">Recent posts</h2>
        {topPosts.length === 0 ? (
          <p className="text-xs text-muted">
            You haven&apos;t published anything yet. Create your first post to see
            stats here.
          </p>
        ) : (
          <div className="space-y-2">
            {topPosts.map((blog: (typeof topPosts)[number]) => (
              <article
                key={blog.id}
                className="card-surface flex items-center justify-between p-3 text-xs sm:p-4"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-slate-900">
                    {blog.title}
                  </p>
                  {blog.excerpt && (
                    <p className="mt-0.5 line-clamp-1 text-[11px] text-muted">
                      {blog.excerpt}
                    </p>
                  )}
                </div>
                <div className="ml-4 flex items-center gap-4 text-[11px] text-muted">
                  <span>{blog._count.views} views</span>
                  <span>{blog._count.likes} likes</span>
                  <span>{blog._count.comments} comments</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
