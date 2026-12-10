"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#packages", label: "UAE Packages" },
  { href: "/jobs/nursing", label: "Nursing" },
  { href: "/jobs/taxi", label: "Taxi Drivers" },
  { href: "/jobs/australia", label: "Australia" },
  { href: "/training", label: "Training" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#8A93A2]/20 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center">
          <img
            src="/images/stepup-logo.jpg"
            alt="StepUp Career Solutions"
            className="h-12 w-auto rounded-md object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#0B2545]/85 transition-colors hover:text-[#1E5AA8]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href="/login"
            className="rounded-lg border border-[#0B2545]/20 px-3.5 py-2 text-xs font-bold text-[#0B2545] transition hover:border-[#1E5AA8] hover:text-[#1E5AA8]"
          >
            Candidate Portal
          </Link>
          <Link
            href="/apply?package=affordable"
            className="grad-navy-blue rounded-lg px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:opacity-95"
          >
            Apply Now
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-[#0B2545] lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#8A93A2]/20 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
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
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="rounded-lg border border-[#0B2545]/20 py-2.5 text-center text-xs font-bold text-[#0B2545]"
              >
                Portal
              </Link>
              <Link
                href="/apply?package=affordable"
                onClick={() => setOpen(false)}
                className="grad-navy-blue rounded-lg py-2.5 text-center text-xs font-bold text-white"
              >
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
