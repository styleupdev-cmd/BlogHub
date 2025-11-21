import Link from "next/link";

/**
 * Pricing page with simple, transparent plans.
 */
export default function PricingPage() {
  return (
    <div className="space-y-10">
      <section className="max-w-3xl space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          Simple pricing that grows with your writing.
        </h1>
        <p className="text-sm leading-relaxed text-muted sm:text-base">
          Start for free, publish as much as you like, and upgrade only when
          you&apos;re ready for advanced analytics and collaboration.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="card-surface flex flex-col p-5 sm:p-6">
          <h2 className="text-sm font-semibold text-slate-900">Starter</h2>
          <p className="mt-1 text-xs text-muted">For readers and new writers.</p>
          <p className="mt-4 text-2xl font-semibold text-slate-950">Free</p>
          <ul className="mt-4 space-y-1 text-xs text-muted">
            <li>• Unlimited reading</li>
            <li>• Up to 10 published posts</li>
            <li>• Basic stats</li>
          </ul>
          <Link href="/sign-up" className="btn-ghost mt-6 text-xs">
            Get started
          </Link>
        </div>

        <div className="card-surface relative flex flex-col border-accent/40 p-5 sm:p-6">
          <span className="absolute right-4 top-4 rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-accent">
            Most popular
          </span>
          <h2 className="text-sm font-semibold text-slate-900">Creator</h2>
          <p className="mt-1 text-xs text-muted">For consistent bloggers.</p>
          <p className="mt-4 text-2xl font-semibold text-slate-950">
            $9<span className="text-xs font-normal text-muted">/month</span>
          </p>
          <ul className="mt-4 space-y-1 text-xs text-muted">
            <li>• Unlimited posts</li>
            <li>• Advanced per-post analytics</li>
            <li>• Priority discovery placement</li>
          </ul>
          <Link href="/sign-up" className="btn-primary mt-6 text-xs">
            Upgrade now
          </Link>
        </div>

        <div className="card-surface flex flex-col p-5 sm:p-6">
          <h2 className="text-sm font-semibold text-slate-900">Studio</h2>
          <p className="mt-1 text-xs text-muted">For teams and publications.</p>
          <p className="mt-4 text-2xl font-semibold text-slate-950">
            $29<span className="text-xs font-normal text-muted">/month</span>
          </p>
          <ul className="mt-4 space-y-1 text-xs text-muted">
            <li>• Multiple writers</li>
            <li>• Team dashboards</li>
            <li>• Priority support</li>
          </ul>
          <Link href="/contact" className="btn-ghost mt-6 text-xs">
            Talk to us
          </Link>
        </div>
      </section>
    </div>
  );
}
