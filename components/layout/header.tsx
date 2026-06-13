"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navLinks } from "@/data/navLinks";
import { siteConfig } from "@/data/siteConfig";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { MobileMenuDrawer } from "@/components/layout/mobile-menu-drawer";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[color:color-mix(in_oklab,var(--color-cream)_90%,white)]/95 backdrop-blur">
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex flex-col leading-none">
          <span className="font-[var(--font-heading)] text-2xl text-[var(--color-charcoal)]">
            {siteConfig.name}
          </span>
          <span className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
            Since {siteConfig.established}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-(--color-cream) text-(--color-charcoal) ring-1 ring-(--color-border)"
                    : "text-[var(--color-charcoal)] hover:bg-[var(--color-sand)]",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild className="hidden md:inline-flex">
            <Link href={siteConfig.ctas.primary.href}>{siteConfig.ctas.primary.label}</Link>
          </Button>
          <MobileMenuDrawer />
        </div>
      </div>
    </header>
  );
}
