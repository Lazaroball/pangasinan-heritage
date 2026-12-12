"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavigationItem } from "@/components/molecules/NavigationItem";
import { SearchForm } from "@/components/molecules/SearchForm";
import { Icon } from "@/components/atoms/Icon";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/heritage-sites", label: "Heritage Sites" },
  { href: "/destinations", label: "Destinations" },
  { href: "/about", label: "About" },
];

export function HeaderNavigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur border-b border-border">
      <div className="max-w-content mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-primary-dark font-semibold text-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
        >
          <Icon name="leaf" size={22} className="text-primary" />
          Pangasinan Heritage
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavigationItem key={link.href} {...link} active={pathname === link.href} />
          ))}
        </nav>

        <div className="hidden md:block w-64">
          <SearchForm />
        </div>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-primary-dark
                     focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <Icon name={mobileOpen ? "close" : "menu"} size={24} />
        </button>
      </div>

      {mobileOpen && (
        <div id="mobile-menu" className="md:hidden border-t border-border bg-surface px-4 py-4">
          <div className="mb-4">
            <SearchForm />
          </div>
          <nav aria-label="Mobile primary" className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                aria-current={pathname === link.href ? "page" : undefined}
                className="py-3 text-base font-medium text-primary-dark border-b border-border last:border-b-0
                           focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}