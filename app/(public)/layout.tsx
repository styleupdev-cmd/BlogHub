import type { ReactNode } from "react";
import MainNav from "@/components/layout/main-nav";
import SiteFooter from "@/components/layout/site-footer";

interface PublicLayoutProps {
  children: ReactNode;
}

/**
 * Layout for all public-facing pages (landing, about, contact, pricing, auth).
 */
export default function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background-soft/40">
      <MainNav />
      <main className="flex-1">
        <div className="section py-10 sm:py-16 lg:py-20">{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}
