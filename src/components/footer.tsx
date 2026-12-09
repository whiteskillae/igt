import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#0B2545] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-4">
            <img
              src="/images/stepup-logo.jpg"
              alt="StepUp Career Solutions"
              className="h-14 w-auto rounded-lg bg-white p-1.5"
            />
            <p className="text-sm leading-relaxed text-[#E6F1FF]/80">
              Your Career. Your Next Step. Connecting skilled healthcare, transport, and trade professionals with verified employers in the UAE and Australia.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-[family-name:var(--font-montserrat)] text-sm font-bold uppercase tracking-wider text-[#F7D06A]">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-[#E6F1FF]/80">
              <li><Link href="/" className="hover:text-[#F7D06A]">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#F7D06A]">About Us</Link></li>
              <li><Link href="/services" className="hover:text-[#F7D06A]">Services</Link></li>
              <li><Link href="/faq" className="hover:text-[#F7D06A]">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-[family-name:var(--font-montserrat)] text-sm font-bold uppercase tracking-wider text-[#F7D06A]">
              Career Pathways
            </h4>
            <ul className="space-y-2.5 text-sm text-[#E6F1FF]/80">
              <li><Link href="/candidates" className="hover:text-[#F7D06A]">UAE Nursing Jobs</Link></li>
              <li><Link href="/candidates" className="hover:text-[#F7D06A]">Dubai RTA Taxi Drivers</Link></li>
              <li><Link href="/candidates" className="hover:text-[#F7D06A]">Australia Skilled Jobs</Link></li>
              <li><Link href="/employers" className="hover:text-[#F7D06A]">For Employers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-[family-name:var(--font-montserrat)] text-sm font-bold uppercase tracking-wider text-[#F7D06A]">
              Contact
            </h4>
            <p className="text-sm text-[#E6F1FF]/80">
              Dubai, UAE &amp; Melbourne, Australia
            </p>
            <Link
              href="/contact"
              className="grad-gold mt-4 inline-block rounded-lg px-5 py-2.5 text-sm font-bold text-[#0B2545] transition hover:opacity-95"
            >
              Book Consultation
            </Link>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-[#8A93A2]">
          © {new Date().getFullYear()} StepUp Career Solutions. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
