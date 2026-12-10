import Link from "next/link";
import { Download, Mail, Award, Briefcase, QrCode } from "lucide-react";

export default function PortfolioPage() {
  return (
    <div className="bg-[#F4F7FB] py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <span className="rounded-full bg-[#E6F1FF] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
            Digital Portfolio CV Preview
          </span>
          <Link href="/packages/affordable" className="text-xs font-bold text-[#0B2545] underline">
            ← Back to Packages
          </Link>
        </div>

        <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
          {/* Header */}
          <div className="grad-navy-blue p-8 text-white sm:p-12">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#F7D06A]">
                  Hello, I Am
                </p>
                <h1 className="mt-2 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold text-white sm:text-4xl">
                  Aarav Sharma
                </h1>
                <p className="mt-1 text-base font-medium text-[#E6F1FF]">
                  Digital Marketing &amp; Growth Specialist · Target: Dubai, UAE
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button className="grad-gold inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-[#0B2545]">
                    <Download className="h-4 w-4" /> Download ATS CV
                  </button>
                  <a
                    href="#contact-candidate"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-2.5 text-xs font-bold text-white"
                  >
                    <Mail className="h-4 w-4" /> Contact Me
                  </a>
                </div>
              </div>
              <div className="flex flex-col items-center rounded-2xl bg-white/10 p-4 text-center">
                <QrCode className="h-16 w-16 text-[#F7D06A]" />
                <span className="mt-2 text-[10px] text-[#E6F1FF]/80">Shareable Portfolio QR</span>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="grid gap-8 p-8 sm:p-12 md:grid-cols-3">
            <div className="space-y-6 md:col-span-2">
              <div>
                <h2 className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-[#0B2545]">
                  About Me
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Results-driven Digital Marketing Specialist with 4+ years of experience managing performance campaigns, SEO, and lead generation funnels. Ready for immediate interviews in Dubai.
                </p>
              </div>

              <div>
                <h2 className="flex items-center gap-2 font-[family-name:var(--font-montserrat)] text-lg font-bold text-[#0B2545]">
                  <Briefcase className="h-5 w-5 text-[#1E5AA8]" /> Featured Projects
                </h2>
                <div className="mt-3 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-[#F4F7FB] p-4">
                    <div className="text-sm font-bold text-[#0B2545]">UAE Real Estate Lead Funnel</div>
                    <p className="mt-1 text-xs text-slate-600">Generated 1,400+ qualified leads at 32% lower CPL.</p>
                  </div>
                  <div className="rounded-xl bg-[#F4F7FB] p-4">
                    <div className="text-sm font-bold text-[#0B2545]">E-Commerce ROAS Scale</div>
                    <p className="mt-1 text-xs text-slate-600">Scaled Meta &amp; Google Ads to 4.2x blended ROAS.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h2 className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-[#0B2545]">
                  Technical Skills
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Google Ads", "Meta Ads", "SEO", "GA4", "HubSpot", "Copywriting"].map((sk) => (
                    <span key={sk} className="rounded-lg bg-[#E6F1FF] px-2.5 py-1 text-xs font-semibold text-[#0B2545]">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="flex items-center gap-2 font-[family-name:var(--font-montserrat)] text-lg font-bold text-[#0B2545]">
                  <Award className="h-5 w-5 text-[#C99700]" /> Certificates
                </h2>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
                  <li>• Google Ads Search Certification</li>
                  <li>• HubSpot Inbound Marketing</li>
                  <li>• MBA in Marketing Management</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
