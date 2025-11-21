import type { ReactNode } from "react";
import MainNav from "@/components/layout/main-nav";
import SiteFooter from "@/components/layout/site-footer";

interface ProtectedLayoutProps {
  children: ReactNode;
}

/**
 * Layout for authenticated pages.
 * Access is enforced by Clerk middleware; this layout focuses on structure.
 */
export default function ProtectedLayout({ children }: ProtectedLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background-soft/40">
      <MainNav />
      <main className="flex-1">
        <div className="section py-8 sm:py-10 lg:py-12">{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}
