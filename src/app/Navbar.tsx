"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Heart, User, ShoppingBag, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/collections" },
  { label: "Earrings", href: "/collections/earrings" },
  { label: "Rings", href: "/collections/rings" },
  { label: "Necklaces", href: "/collections/necklaces" },
  { label: "About", href: "/about" },
];

// TODO (Phase 6): swap these for live counts from the Zustand cart/wishlist stores.
const CART_COUNT = 0;
const WISHLIST_COUNT = 0;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-(--color-bg-secondary) bg-(--color-bg)/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Logo — a wordmark in Playfair Display, since the full crest
            lockup (public/brand/varenyam-logo.jpg) reads better large
            (hero, Instagram, About page) than shrunk into a nav bar. */}
        <Link href="/" className="shrink-0">
          <span className="font-heading text-xl leading-none text-(--color-accent) sm:text-2xl">
            Varenyam
          </span>
          <span className="block font-body text-[0.6rem] tracking-[0.3em] text-(--color-text)/70 sm:text-xs">
            CREATIONS
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-body text-sm text-(--color-text) transition hover:text-(--color-accent)"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Action icons */}
        <div className="flex items-center gap-4 text-(--color-text)">
          <Link
            href="/search"
            aria-label="Search"
            className="hidden transition hover:text-(--color-accent) sm:inline-flex"
          >
            <Search size={20} />
          </Link>
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative transition hover:text-(--color-accent)"
          >
            <Heart size={20} />
            {WISHLIST_COUNT > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-(--color-accent) text-[10px] text-(--color-bg)">
                {WISHLIST_COUNT}
              </span>
            )}
          </Link>
          <Link
            href="/account"
            aria-label="Account"
            className="hidden transition hover:text-(--color-accent) sm:inline-flex"
          >
            <User size={20} />
          </Link>
          <Link
            href="/cart"
            aria-label="Cart"
            className="relative transition hover:text-(--color-accent)"
          >
            <ShoppingBag size={20} />
            {CART_COUNT > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-(--color-accent) text-[10px] text-(--color-bg)">
                {CART_COUNT}
              </span>
            )}
          </Link>
          <button
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="lg:hidden"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile nav drawer (simple dropdown for now — a slide-in sheet
          with the cart preview can replace this in Phase 6). */}
      {mobileOpen && (
        <nav className="flex flex-col gap-1 border-t border-(--color-bg-secondary) bg-(--color-bg) px-4 pb-4 lg:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-2 text-sm text-(--color-text)"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}