"use client";

import { useState } from "react";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import Link from "next/link";

interface BlogLikeButtonProps {
  slug: string;
  initialCount: number;
}

/**
 * Client-side like button that talks to the like API.
 */
export const BlogLikeButton = ({ slug, initialCount }: BlogLikeButtonProps) => {
  const [count, setCount] = useState(initialCount);
  const [hasLiked, setHasLiked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const toggleLike = async (): Promise<void> => {
    if (isLoading) return;

    setIsLoading(true);
    try {
      const method = hasLiked ? "DELETE" : "POST";
      const response = await fetch(`/api/blogs/${slug}/like`, { method });
      if (!response.ok) {
        throw new Error("Failed to update like");
      }
      setHasLiked(!hasLiked);
      setCount((current) => current + (hasLiked ? -1 : 1));
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center gap-2 text-xs">
      <SignedIn>
        <button
          type="button"
          onClick={() => void toggleLike()}
          disabled={isLoading}
          className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 transition ${hasLiked ? "border-accent bg-accent/10 text-accent" : "border-slate-200 text-muted hover:bg-accent/5"}`}
        >
          <span>♥</span>
          <span>{count}</span>
        </button>
      </SignedIn>
      <SignedOut>
        <Link
          href="/sign-in"
          className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-xs text-muted hover:bg-accent/5"
        >
          ♥ {count} · Log in to like
        </Link>
      </SignedOut>
    </div>
  );
};
