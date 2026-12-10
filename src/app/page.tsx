import ColdEmailCrowdHero from "@/components/ui/cold-email-crowd-hero";
import Link from "next/link";
import {
  PACKAGES,
  COMPARISON_ROWS,
  CAREER_SECTORS,
  BRIEF_FAQS,
} from "@/data/career-data";
import { CheckCircle2, ArrowRight, Stethoscope, Car, Globe2 } from "lucide-react";

const HOW_IT_WORKS = [
  { step: "01", title: "Choose a Plan", desc: "Compare Standard, Affordable, and Premium UAE Career Programs." },
  { step: "02", title: "Apply Online", desc: "Submit personal & career details to receive your unique Application ID." },
  { step: "03", title: "Consult & Verify", desc: "Eligibility review, document verification, and written confirmation." },
  { step: "04", title: "Prepare CV & Interviews", desc: "ATS CV, digital portfolio website, and mock interview training." },
  { step: "05", title: "Travel & Stay", desc: "UAE visa assistance, accommodation check-in, and NOL transit support." },
  { step: "06", title: "Track in Portal", desc: "Monitor milestones, interview schedules, and coordinator support." },
];

export default function HomePage() {
  const pkgList = [PACKAGES.standard, PACKAGES.affordable, PACKAGES.premium];

  return (
    <div>
      <ColdEmailCrowdHero />

      {/* 3 Package Cards */}
      <section id="packages" className="bg-[#F4F7FB] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-[#E6F1FF] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
              UAE Career Program
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold text-[#0B2545] sm:text-4xl">
              Build Your Future in the UAE with Professional Career Support
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Select a transparent, structured career support program tailored to your goals.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {pkgList.map((pkg) => (
              <div
                key={pkg.slug}
                className={`relative flex flex-col justify-between rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${
                  pkg.popular ? "border-2 border-[#C99700]" : "border border-[#8A93A2]/20"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#E6F1FF] px-3 py-1 text-xs font-bold text-[#1E5AA8]">
                      {pkg.visaType}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        pkg.popular ? "bg-[#F7D06A] text-[#0B2545]" : "bg-[#F4F7FB] text-[#0B2545]"
                      }`}
                    >
                      {pkg.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 font-[family-name:var(--font-montserrat)] text-xl font-extrabold text-[#0B2545]">
                    {pkg.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#C99700]">{pkg.subtitle}</p>
                  <div className="mt-4 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold text-[#0B2545]">
                    {pkg.price}
                  </div>
                  <p className="mt-3 text-sm text-slate-600">{pkg.summary}</p>
                  <ul className="mt-6 space-y-2.5">
                    {pkg.inclusions.slice(0, 6).map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5 text-xs font-medium text-[#0B2545]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E5AA8]" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-col gap-2.5">
                  <Link
                    href={`/packages/${pkg.slug}`}
                    className={`block rounded-xl py-3 text-center text-sm font-bold transition ${
                      pkg.popular
                        ? "grad-gold text-[#0B2545]"
                        : "grad-navy-blue text-white"
                    }`}
                  >
                    {pkg.ctaLabel}
                  </Link>
                  <Link
                    href={`/apply?package=${pkg.slug}`}
                    className="block rounded-xl border border-[#0B2545]/15 py-2.5 text-center text-xs font-bold text-[#0B2545] hover:border-[#1E5AA8]"
                  >
                    Apply Now
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Comparison Matrix */}
          <div className="mt-16 overflow-x-auto rounded-3xl border border-[#8A93A2]/20 bg-white shadow-sm">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="bg-[#0B2545] text-white">
                  <th className="px-6 py-4 font-[family-name:var(--font-montserrat)] font-bold">Service</th>
                  <th className="px-6 py-4 font-[family-name:var(--font-montserrat)] font-bold">Standard</th>
                  <th className="px-6 py-4 font-[family-name:var(--font-montserrat)] font-bold text-[#F7D06A]">Affordable / No Doubt</th>
                  <th className="px-6 py-4 font-[family-name:var(--font-montserrat)] font-bold">Premium</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#8A93A2]/15">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.service} className="hover:bg-[#F4F7FB]">
                    <td className="px-6 py-3.5 font-bold text-[#0B2545]">{row.service}</td>
                    <td className="px-6 py-3.5 text-slate-600">{row.standard}</td>
                    <td className="px-6 py-3.5 font-semibold text-[#1E5AA8]">{row.affordable}</td>
                    <td className="px-6 py-3.5 text-slate-600">{row.premium}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[#8A93A2]">
            *Residence visa type, validity, eligibility, full fees and authority approval must be confirmed. **Employment is not guaranteed; any recruitment or employer matching is conducted through compliant, licensed channels. Food is not included in the Affordable Package.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-full bg-[#E6F1FF] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
              Candidate Journey
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold text-[#0B2545]">
              How It Works
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HOW_IT_WORKS.map((item) => (
              <div key={item.step} className="rounded-2xl border border-[#8A93A2]/20 bg-[#F4F7FB] p-6">
                <span className="font-[family-name:var(--font-montserrat)] text-2xl font-extrabold text-[#C99700]">
                  {item.step}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-montserrat)] text-lg font-bold text-[#0B2545]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Original Global Job Pathways */}
      <section className="bg-[#0B2545] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-full bg-[#F7D06A] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0B2545]">
              Specialized Recruitment Pathways
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold text-white">
              Global Healthcare, Transport &amp; Skilled Migration
            </h2>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Stethoscope,
                title: "UAE & Global Nursing",
                desc: "DHA, MOH & HAAD licensing, DataFlow verification, and hospital placements in UAE, Qatar, Australia & Germany.",
                href: "/jobs/nursing",
              },
              {
                icon: Car,
                title: "Dubai RTA Taxi Drivers",
                desc: "RTA fleet opportunities with training, license conversion, accommodation, and Australia Logistics pathways.",
                href: "/jobs/taxi",
              },
              {
                icon: Globe2,
                title: "Australia Skilled Jobs",
                desc: "Subclass 482 & 186 pathways in Construction, Hospitality, Logistics, and Retail.",
                href: "/jobs/australia",
              },
            ].map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="rounded-2xl border border-white/15 bg-white/5 p-8">
                  <Icon className="h-8 w-8 text-[#F7D06A]" />
                  <h3 className="mt-4 font-[family-name:var(--font-montserrat)] text-xl font-bold text-white">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#E6F1FF]/80">{p.desc}</p>
                  <Link href={p.href} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#F7D06A]">
                    View Details <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Career Sectors + FAQs */}
      <section className="bg-[#F4F7FB] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="font-[family-name:var(--font-montserrat)] text-2xl font-extrabold text-[#0B2545]">
              Areas of Career Guidance
            </h2>
            <p className="mt-1 text-xs text-[#8A93A2]">
              These are areas of career guidance, not a list of confirmed vacancies.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {CAREER_SECTORS.map((sec) => (
                <span key={sec} className="rounded-full bg-[#E6F1FF] px-3.5 py-1.5 text-xs font-semibold text-[#0B2545]">
                  {sec}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {BRIEF_FAQS.map((f) => (
              <div key={f.q} className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="font-[family-name:var(--font-montserrat)] text-base font-bold text-[#0B2545]">{f.q}</h3>
                <p className="mt-2 text-sm text-slate-600">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
