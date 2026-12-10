import Link from "next/link";
import { COMPANY_CONTACT } from "@/data/career-data";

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
              {COMPANY_CONTACT.tagline} Complete UAE Career Programs &amp; Global Recruitment Pathways.
            </p>
            <p className="text-xs text-[#8A93A2]">{COMPANY_CONTACT.address}</p>
          </div>

          <div>
            <h4 className="mb-4 font-[family-name:var(--font-montserrat)] text-xs font-bold uppercase tracking-wider text-[#F7D06A]">
              UAE Packages
            </h4>
            <ul className="space-y-2.5 text-sm text-[#E6F1FF]/80">
              <li><Link href="/packages/standard" className="hover:text-[#F7D06A]">Standard (₹84,999)</Link></li>
              <li><Link href="/packages/affordable" className="hover:text-[#F7D06A]">Affordable / No Doubt (₹1,30,000)</Link></li>
              <li><Link href="/packages/premium" className="hover:text-[#F7D06A]">Premium Residence (₹1,49,999)</Link></li>
              <li><Link href="/portfolio" className="hover:text-[#F7D06A]">Sample Portfolio CV</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-[family-name:var(--font-montserrat)] text-xs font-bold uppercase tracking-wider text-[#F7D06A]">
              Global Pathways
            </h4>
            <ul className="space-y-2.5 text-sm text-[#E6F1FF]/80">
              <li><Link href="/jobs/nursing" className="hover:text-[#F7D06A]">UAE &amp; Global Nursing</Link></li>
              <li><Link href="/jobs/taxi" className="hover:text-[#F7D06A]">Dubai RTA Taxi Drivers</Link></li>
              <li><Link href="/jobs/australia" className="hover:text-[#F7D06A]">Australia Skilled Jobs</Link></li>
              <li><Link href="/training" className="hover:text-[#F7D06A]">Training &amp; DataFlow</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-[family-name:var(--font-montserrat)] text-xs font-bold uppercase tracking-wider text-[#F7D06A]">
              Support &amp; Legal
            </h4>
            <ul className="space-y-2.5 text-sm text-[#E6F1FF]/80">
              <li><Link href="/dashboard" className="hover:text-[#F7D06A]">Candidate Portal</Link></li>
              <li><Link href="/terms" className="hover:text-[#F7D06A]">Terms &amp; Conditions</Link></li>
              <li><Link href="/privacy" className="hover:text-[#F7D06A]">Privacy Policy</Link></li>
              <li>
                <a href={COMPANY_CONTACT.whatsappPrimaryUrl} target="_blank" className="text-[#F7D06A] hover:underline">
                  WhatsApp: {COMPANY_CONTACT.whatsappPrimary}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-[#8A93A2]">
          © {new Date().getFullYear()} {COMPANY_CONTACT.brand}. All rights reserved. Guidance and preparation provided; employment and visa issuance remain subject to eligibility and authority approval.
        </div>
      </div>
    </footer>
  );
}
