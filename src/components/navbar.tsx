"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/candidates", label: "Candidates" },
  { href: "/employers", label: "Employers" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#8A93A2]/20 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <img
            src="/images/stepup-logo.jpg"
            alt="StepUp Career Solutions"
            className="h-12 w-auto rounded-md object-contain"
          />
          <div className="hidden sm:block">
            <span className="block font-[family-name:var(--font-montserrat)] text-lg font-extrabold tracking-tight text-[#0B2545]">
              StepUp
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C99700]">
              Career Solutions
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#0B2545]/80 transition-colors hover:text-[#1E5AA8]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/candidates"
            className="rounded-lg border border-[#0B2545]/20 px-4 py-2 text-sm font-semibold text-[#0B2545] transition hover:border-[#1E5AA8] hover:text-[#1E5AA8]"
          >
            Find Jobs
          </Link>
          <Link
            href="/contact"
            className="grad-navy-blue rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
          >
            Get Started
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-[#0B2545] md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#8A93A2]/20 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-semibold text-[#0B2545] hover:bg-[#E6F1FF]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="grad-navy-blue mt-2 rounded-lg px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
