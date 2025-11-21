import Link from "next/link";
import type { FC } from "react";

/** Simple, clean footer shared across pages. */
export const SiteFooter: FC = () => {
  return (
    <footer className="border-t border-slate-200 bg-white/70">
      <div className="section flex flex-col gap-3 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} BlogHub. Built for writers who love to
          share ideas.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/about" className="hover:text-slate-900">
            About
          </Link>
          <Link href="/pricing" className="hover:text-slate-900">
            Pricing
          </Link>
          <Link href="/contact" className="hover:text-slate-900">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
