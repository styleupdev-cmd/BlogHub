"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import type { FC } from "react";

const links: { href: string; label: string; protected?: boolean }[] = [
  { href: "/", label: "Home" },
  { href: "/discover", label: "Discover", protected: true },
  { href: "/about", label: "About" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
  { href: "/dashboard", label: "Dashboard", protected: true },
  { href: "/create", label: "Create", protected: true },
];

/**
 * Main navigation bar shared across public and protected pages.
 * It reacts to the current route and shows Clerk auth controls.
 */
export const MainNav: FC = () => {
  const pathname = usePathname();

  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="section flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-accent/10 text-sm font-semibold text-accent">
            BH
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight text-slate-900">
              BlogHub
            </span>
            <span className="text-xs text-muted">Inspiration for every writer</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-muted md:flex">
          {links.map((link) => {
            // More precise active state detection to avoid false positives
            const isActive = link.href === "/"
              ? pathname === "/"
              : pathname === link.href || pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={
                  isActive
                    ? "text-slate-900 border-b-2 border-accent pb-1"
                    : "hover:text-slate-900"
                }
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <SignedOut>
            <Link href="/sign-in" className="btn-ghost hidden text-xs md:inline-flex">
              Log in
            </Link>
            <Link href="/sign-up" className="btn-primary text-xs">
              Get started
            </Link>
          </SignedOut>
          <SignedIn>
            <Link
              href="/create"
              className="hidden rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent hover:bg-accent/15 sm:inline-flex"
            >
              New Post
            </Link>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>
      </div>
    </header>
  );
};

export default MainNav;