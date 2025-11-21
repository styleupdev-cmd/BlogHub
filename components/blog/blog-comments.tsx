"use client";

import { useEffect, useState, type FormEvent } from "react";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import Link from "next/link";

interface BlogCommentsProps {
  slug: string;
}

interface CommentUser {
  id: string;
  displayName: string | null;
  imageUrl: string | null;
}

interface Comment {
  id: string;
  content: string;
  createdAt: string;
  user: CommentUser;
}

/**
 * Client-side comments list and composer.
 */
export const BlogComments = ({ slug }: BlogCommentsProps) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchInitial = async (): Promise<void> => {
      const response = await fetch(`/api/blogs/${slug}`);
      if (!response.ok) return;
      const data = await response.json();
      setComments(data.comments ?? []);
    };

    void fetchInitial();
  }, [slug]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    if (!content.trim()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch(`/api/blogs/${slug}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });

      if (!response.ok) {
        throw new Error("Failed to post comment");
      }

      const created: Comment = await response.json();
      setComments((existing) => [...existing, created]);
      setContent("");
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-sm font-semibold text-slate-900">Comments</h2>

      <div className="space-y-3 text-xs">
        {comments.length === 0 ? (
          <p className="text-muted">No comments yet. Start the conversation.</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="rounded-xl bg-surface-soft px-3 py-2">
              <p className="text-[11px] font-medium text-slate-900">
                {comment.user.displayName ?? "Reader"}
              </p>
              <p className="mt-1 text-xs text-slate-700">{comment.content}</p>
            </div>
          ))
        )}
      </div>

      <SignedIn>
        <form onSubmit={handleSubmit} className="space-y-2">
          <textarea
            rows={3}
            value={content}
            onChange={(event) => setContent(event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs outline-none ring-accent/10 placeholder:text-muted/60 focus:ring-2"
            placeholder="Share your thoughts on this post"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary text-xs disabled:opacity-70"
            >
              {isSubmitting ? "Posting..." : "Post comment"}
            </button>
          </div>
        </form>
      </SignedIn>

      <SignedOut>
        <p className="text-xs text-muted">
          <Link href="/sign-in" className="text-accent hover:underline">
            Log in
          </Link>{" "}
          to join the discussion.
        </p>
      </SignedOut>
    </div>
  );
};
