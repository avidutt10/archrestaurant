"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import { navLinks } from "@/data/navLinks";
import { siteConfig } from "@/data/siteConfig";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTrigger } from "@/components/ui/sheet";

export function MobileMenuDrawer() {
  const pathname = usePathname();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="md:hidden" aria-label="Open navigation menu">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <p className="font-[var(--font-heading)] text-2xl text-[var(--color-charcoal)]">
            {siteConfig.name}
          </p>
          <p className="mt-2 max-w-sm text-sm text-[var(--color-muted)]">
            {siteConfig.shortDescription}
          </p>
        </SheetHeader>
        <nav aria-label="Mobile navigation" className="space-y-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "block rounded-xl px-4 py-3 text-sm font-medium transition-colors",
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
        <div className="mt-8">
          <Button asChild className="w-full">
            <Link href={siteConfig.ctas.primary.href}>{siteConfig.ctas.primary.label}</Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
