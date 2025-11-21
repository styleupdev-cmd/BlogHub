"use client";

import { useEffect, useState, type FormEvent } from "react";

interface Profile {
  displayName: string | null;
  bio: string | null;
  websiteUrl: string | null;
  xHandle: string | null;
}

/**
 * Profile page – lets the user update basic profile information stored in Prisma.
 */
export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async (): Promise<void> => {
      const response = await fetch("/api/profile");
      if (!response.ok) return;
      const data: Profile = await response.json();
      setProfile(data);
    };

    void fetchProfile();
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    if (!profile) return;
    setError(null);
    setSuccess(null);
    setIsSaving(true);

    try {
      const response = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error ?? "Failed to save profile.");
      }

      setSuccess("Profile updated.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsSaving(false);
    }
  };

  if (!profile) {
    return <p className="text-sm text-muted">Loading profile…</p>;
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-950">
          Profile
        </h1>
        <p className="text-xs text-muted sm:text-sm">
          Update how you appear across BlogHub.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="card-surface space-y-4 p-4 sm:p-6">
        {error && <p className="text-xs text-red-600">{error}</p>}
        {success && <p className="text-xs text-emerald-600">{success}</p>}

        <div>
          <label className="block text-xs font-medium text-slate-900">
            Display name
          </label>
          <input
            type="text"
            value={profile.displayName ?? ""}
            onChange={(event) =>
              setProfile({ ...profile, displayName: event.target.value })
            }
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs outline-none ring-accent/10 placeholder:text-muted/60 focus:ring-2"
            placeholder="How your name appears"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-900">
            Bio
          </label>
          <textarea
            rows={3}
            value={profile.bio ?? ""}
            onChange={(event) =>
              setProfile({ ...profile, bio: event.target.value })
            }
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs outline-none ring-accent/10 placeholder:text-muted/60 focus:ring-2"
            placeholder="Tell readers who you are and what you write about"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-slate-900">
              Website
            </label>
            <input
              type="url"
              value={profile.websiteUrl ?? ""}
              onChange={(event) =>
                setProfile({ ...profile, websiteUrl: event.target.value })
              }
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs outline-none ring-accent/10 placeholder:text-muted/60 focus:ring-2"
              placeholder="https://your-site.com"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-900">
              X (Twitter)
            </label>
            <input
              type="text"
              value={profile.xHandle ?? ""}
              onChange={(event) =>
                setProfile({ ...profile, xHandle: event.target.value })
              }
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs outline-none ring-accent/10 placeholder:text-muted/60 focus:ring-2"
              placeholder="@handle"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSaving}
            className="btn-primary text-xs disabled:opacity-70"
          >
            {isSaving ? "Saving..." : "Save profile"}
          </button>
        </div>
      </form>
    </div>
  );
}
