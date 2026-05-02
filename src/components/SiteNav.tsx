"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export function SiteNav({ siteName }: { siteName: string }) {
  const [open, setOpen] = useState(false);
  const links: { href: string; label: string }[] = [
    { href: "/menu", label: "Menu" },
    { href: "/reservations", label: "Reservations" },
    { href: "/hours", label: "Hours" },
    { href: "/about", label: "About" },
  ];

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[color:var(--color-bg)]/85 border-b border-[color:var(--color-line)]">
      <nav className="mx-auto max-w-6xl px-6 lg:px-10 h-16 flex items-center justify-between">
        <Link href="/" className="font-display text-2xl tracking-tight">
          {siteName}
        </Link>
        <ul className="hidden sm:flex items-center gap-8 text-sm font-mono uppercase tracking-wider">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="hover:text-[color:var(--color-accent)] transition-colors"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/reservations"
          className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[color:var(--color-ink)] text-[color:var(--color-bg)] text-xs font-mono uppercase tracking-wider"
        >
          Book a table
        </Link>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="sm:hidden p-2"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open && (
        <ul className="sm:hidden border-t border-[color:var(--color-line)] px-6 py-4 space-y-3 text-sm font-mono uppercase tracking-wider">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-1"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
