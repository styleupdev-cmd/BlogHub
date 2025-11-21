/**
 * Contact page with a simple contact form layout.
 * (Form submission wiring can be added later via API route or external tool.)
 */
export default function ContactPage() {
  return (
    <div className="grid gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <section className="space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          Get in touch.
        </h1>
        <p className="text-sm leading-relaxed text-muted sm:text-base">
          Have questions about BlogHub, pricing, or partnerships? Send us a
          message and we&apos;ll get back to you.
        </p>

        <form className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-900">
              Name
            </label>
            <input
              type="text"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs outline-none ring-accent/10 placeholder:text-muted/60 focus:ring-2"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-900">
              Email
            </label>
            <input
              type="email"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs outline-none ring-accent/10 placeholder:text-muted/60 focus:ring-2"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-900">
              Message
            </label>
            <textarea
              rows={4}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs outline-none ring-accent/10 placeholder:text-muted/60 focus:ring-2"
              placeholder="Tell us how we can help"
            />
          </div>
          <button type="button" className="btn-primary text-xs">
            Send message
          </button>
        </form>
      </section>

      <aside className="card-surface p-5 sm:p-6">
        <h2 className="text-sm font-semibold text-slate-900">Need quick help?</h2>
        <p className="mt-2 text-xs text-muted">
          Check our docs and FAQs for faster answers to common questions
          about using BlogHub.
        </p>
        <ul className="mt-4 space-y-1 text-xs text-muted">
          <li>• Getting started guides</li>
          <li>• Writing and formatting help</li>
          <li>• Analytics and dashboards</li>
        </ul>
      </aside>
    </div>
  );
}
