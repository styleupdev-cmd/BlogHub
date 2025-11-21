"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

interface CreateBlogPayload {
  title: string;
  content: string;
  excerpt?: string;
  coverImageUrl?: string;
  tags: string[];
}

/**
 * Blog creation page – client component so we can manage form state easily.
 */
export default function CreateBlogPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const payload: CreateBlogPayload = {
      title: title.trim(),
      content: content.trim(),
      excerpt: excerpt.trim() || undefined,
      tags: tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

    try {
      const response = await fetch("/api/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error ?? "Failed to create blog post.");
      }

      const data: { slug: string } = await response.json();
      router.push(`/blogs/${data.slug}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-950">
          Create a new post
        </h1>
        <p className="text-xs text-muted sm:text-sm">
          Share your ideas with the BlogHub community.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="card-surface space-y-4 p-4 sm:p-6">
        {error && <p className="text-xs text-red-600">{error}</p>}

        <div>
          <label className="block text-xs font-medium text-slate-900">
            Title
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs outline-none ring-accent/10 placeholder:text-muted/60 focus:ring-2"
            placeholder="A headline that captures your idea"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-900">
            Short description
          </label>
          <textarea
            rows={2}
            value={excerpt}
            onChange={(event) => setExcerpt(event.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs outline-none ring-accent/10 placeholder:text-muted/60 focus:ring-2"
            placeholder="One or two sentences that describe your post"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-900">
            Content
          </label>
          <textarea
            rows={10}
            required
            value={content}
            onChange={(event) => setContent(event.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs outline-none ring-accent/10 placeholder:text-muted/60 focus:ring-2"
            placeholder="Write your story here..."
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-900">
            Tags
          </label>
          <input
            type="text"
            value={tags}
            onChange={(event) => setTags(event.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs outline-none ring-accent/10 placeholder:text-muted/60 focus:ring-2"
            placeholder="design, engineering, growth"
          />
          <p className="mt-1 text-[11px] text-muted">
            Separate tags with commas. They help readers discover your work.
          </p>
        </div>

        <div className="flex justify-end gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary text-xs disabled:opacity-70"
          >
            {isSubmitting ? "Publishing..." : "Publish post"}
          </button>
        </div>
      </form>
    </div>
  );
}
