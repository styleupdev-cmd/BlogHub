import MainNav from "@/components/layout/main-nav";
import SiteFooter from "@/components/layout/site-footer";
import Link from "next/link";

/**
 * BlogHub landing page.
 * Focused on discovery and creation of blogs with a clean hero and feature sections.
 */
export default function PublicHomePage() {
  return (
    <><header>
      <MainNav />
    </header>
      <div className="space-y-16">
        {/* Hero section */}
        <section className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center">
          <div className="space-y-6">
            <span className="inline-flex items-center rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
              BlogHub · Your home for ideas
            </span>
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Discover brilliant blogs.
              <br />
              Share your own story.
            </h1>
            <p className="max-w-xl text-balance text-sm leading-relaxed text-muted sm:text-base">
              BlogHub helps you find inspiring posts from creators like you and
              publish your own work with beautiful layouts, fast performance, and
              built-in analytics.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/sign-up" className="btn-primary text-sm">
                Start writing for free
              </Link>
              <Link
                href="/discover"
                className="btn-ghost text-sm text-slate-900 hover:text-slate-900"
              >
                Browse trending posts
              </Link>
            </div>
            <dl className="mt-6 grid gap-4 text-xs text-muted sm:grid-cols-3">
              <div>
                <dt className="font-medium text-slate-900">For readers</dt>
                <dd>Curated discovery feed, tags, and search to find what moves you.</dd>
              </div>
              <div>
                <dt className="font-medium text-slate-900">For writers</dt>
                <dd>Focused editor, cover images, and rich stats on every post.</dd>
              </div>
              <div>
                <dt className="font-medium text-slate-900">For teams</dt>
                <dd>Invite collaborators and grow an audience together.</dd>
              </div>
            </dl>
          </div>
          <div className="card-surface p-5 sm:p-6 lg:p-7">
            <p className="mb-4 text-xs font-medium uppercase tracking-wide text-muted">
              Live snapshot
            </p>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-900">
                  Weekly readers
                </span>
                <span className="text-xs text-emerald-600">+18% this week</span>
              </div>
              <div className="flex items-end gap-1">
                {[40, 52, 70, 58, 90, 75, 100].map((height, index) => (
                  <div
                    // Using index as key is acceptable for this static decorative chart.
                    key={index}
                    className="flex-1 rounded-t-full bg-accent/20"
                    style={{ height: `${height}%` }} />
                ))}
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
                <div className="rounded-xl bg-accent/5 p-3">
                  <p className="text-[10px] uppercase tracking-wide text-muted">
                    Total views
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    128.4k
                  </p>
                </div>
                <div className="rounded-xl bg-accent/5 p-3">
                  <p className="text-[10px] uppercase tracking-wide text-muted">
                    Likes
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">8.9k</p>
                </div>
                <div className="rounded-xl bg-accent/5 p-3">
                  <p className="text-[10px] uppercase tracking-wide text-muted">
                    Comments
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">3.1k</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature grid */}
        <section className="grid gap-6 md:grid-cols-3">
          <div className="card-surface p-5 sm:p-6">
            <h2 className="text-sm font-semibold text-slate-900">Discover</h2>
            <p className="mt-2 text-xs text-muted">
              Explore a feed tuned for inspiration: trending posts, fresh voices,
              and topics you care about.
            </p>
          </div>
          <div className="card-surface p-5 sm:p-6">
            <h2 className="text-sm font-semibold text-slate-900">Create</h2>
            <p className="mt-2 text-xs text-muted">
              Draft, edit, and publish in a focused writing experience with cover
              images and tag support.
            </p>
          </div>
          <div className="card-surface p-5 sm:p-6">
            <h2 className="text-sm font-semibold text-slate-900">Measure</h2>
            <p className="mt-2 text-xs text-muted">
              See what resonates with views, likes, and comments per post and
              across your entire portfolio.
            </p>
          </div>
        </section>
      </div>
      <SiteFooter />
    </>
  );
}
