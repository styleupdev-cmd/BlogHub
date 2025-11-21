/**
 * About page describing BlogHub's mission and product philosophy.
 */
export default function AboutPage() {
  return (
    <div className="space-y-10">
      <section className="max-w-3xl space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          Built for curious readers and bold writers.
        </h1>
        <p className="text-sm leading-relaxed text-muted sm:text-base">
          BlogHub started with a simple idea: the best writing deserves a home
          where discovery, creation, and analytics feel effortless. Whether
          you&apos;re publishing your first post or growing a loyal audience,
          BlogHub stays out of your way so your ideas can shine.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="card-surface p-5 sm:p-6">
          <h2 className="text-sm font-semibold text-slate-900">Thoughtful discovery</h2>
          <p className="mt-2 text-xs text-muted">
            A curated feed that surfaces high-signal posts, new voices, and
            topics you actually care about.
          </p>
        </div>
        <div className="card-surface p-5 sm:p-6">
          <h2 className="text-sm font-semibold text-slate-900">Delightful writing</h2>
          <p className="mt-2 text-xs text-muted">
            A focused editor with sensible defaults, so you never fight the
            tool when you&apos;re in the flow.
          </p>
        </div>
        <div className="card-surface p-5 sm:p-6">
          <h2 className="text-sm font-semibold text-slate-900">Actionable stats</h2>
          <p className="mt-2 text-xs text-muted">
            Clean, real-time dashboards that show what&apos;s resonating and
            where to invest your creative energy.
          </p>
        </div>
      </section>
    </div>
  );
}
