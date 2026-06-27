"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 bg-[var(--background)]/90 backdrop-blur-md border-b border-[var(--garage-border)]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-medium text-[var(--garage-orange)] tracking-tight">
            GARAGE
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="#" className="text-[14px] font-normal text-[var(--garage-secondary)] hover:text-[var(--garage-dark)] transition-colors">
              Browse
            </Link>
            <Link href="#" className="text-[14px] font-normal text-[var(--garage-secondary)] hover:text-[var(--garage-dark)] transition-colors">
              Sell
            </Link>
            <Link href="/" className={`text-[14px] transition-colors ${pathname === "/" ? "font-medium text-[var(--garage-dark)]" : "font-normal text-[var(--garage-secondary)] hover:text-[var(--garage-dark)]"}`}>
              Appraisals
            </Link>
            <Link href="/testimonials" className={`text-[14px] transition-colors ${pathname === "/testimonials" ? "font-medium text-[var(--garage-dark)]" : "font-normal text-[var(--garage-secondary)] hover:text-[var(--garage-dark)]"}`}>
              Testimonials
            </Link>
            <Link href="#" className="text-[14px] font-normal text-[var(--garage-secondary)] hover:text-[var(--garage-dark)] transition-colors">
              How it works
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button className="px-4 py-2 text-[14px] font-medium text-white bg-[var(--garage-dark)] rounded-[var(--radius-md)] hover:opacity-90 transition-opacity">
              Log in
            </button>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {mobileOpen ? (
                <>
                  <line x1="5" y1="5" x2="15" y2="15" />
                  <line x1="5" y1="15" x2="15" y2="5" />
                </>
              ) : (
                <>
                  <line x1="3" y1="5" x2="17" y2="5" />
                  <line x1="3" y1="10" x2="17" y2="10" />
                  <line x1="3" y1="15" x2="17" y2="15" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--garage-border)] bg-[var(--background)] px-6 py-4 space-y-3">
          <Link href="#" className="block text-[14px] font-normal text-[var(--garage-secondary)]">Browse</Link>
          <Link href="#" className="block text-[14px] font-normal text-[var(--garage-secondary)]">Sell</Link>
          <Link href="/" className={`block text-[14px] ${pathname === "/" ? "font-medium text-[var(--garage-dark)]" : "font-normal text-[var(--garage-secondary)]"}`}>Appraisals</Link>
          <Link href="/testimonials" className={`block text-[14px] ${pathname === "/testimonials" ? "font-medium text-[var(--garage-dark)]" : "font-normal text-[var(--garage-secondary)]"}`}>Testimonials</Link>
          <Link href="#" className="block text-[14px] font-normal text-[var(--garage-secondary)]">How it works</Link>
          <button className="w-full mt-2 px-4 py-2 text-[14px] font-medium text-white bg-[var(--garage-dark)] rounded-[var(--radius-md)]">
            Log in
          </button>
        </div>
      )}
    </nav>
  );
}
