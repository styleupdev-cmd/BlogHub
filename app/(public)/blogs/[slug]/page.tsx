import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { BlogLikeButton } from "@/components/blog/blog-like-button";
import { BlogComments } from "@/components/blog/blog-comments";

interface PageProps {
  params: { slug: string };
}

/**
 * Blog detail page – public, but interactive elements (like/comment) require auth.
 */
export default async function BlogDetailPage({ params }: PageProps) {
  const blog = await prisma.blog.findUnique({
    where: { slug: params.slug },
    include: {
      author: true,
      _count: {
        select: { likes: true, comments: true, views: true },
      },
    },
  });

  if (!blog || !blog.published) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <header className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-wide text-accent">
          BlogHub • {blog.tags.join(", ")}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          {blog.title}
        </h1>
        {blog.excerpt && (
          <p className="text-sm text-muted sm:text-base">{blog.excerpt}</p>
        )}
        <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted">
          <span>By {blog.author.displayName ?? "Unknown author"}</span>
          <span>•</span>
          <span>{blog._count.views} views</span>
          <span>•</span>
          <span>{blog._count.likes} likes</span>
          <span>•</span>
          <span>{blog._count.comments} comments</span>
        </div>
        <BlogLikeButton slug={blog.slug} initialCount={blog._count.likes} />
      </header>

      <section className="prose prose-sm max-w-none text-slate-900">
        {/* In a real app you might use a rich-text editor or Markdown renderer. */}
        <p className="whitespace-pre-wrap text-sm leading-relaxed">
          {blog.content}
        </p>
      </section>

      <section className="pt-6">
        <BlogComments slug={blog.slug} />
      </section>
    </article>
  );
}
