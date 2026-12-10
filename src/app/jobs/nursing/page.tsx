import Link from "next/link";
import { CheckCircle2, Stethoscope, Globe2 } from "lucide-react";

const DESTINATIONS = [
  { name: "UAE Nursing Excellence", flag: "🇦🇪", detail: "DHA, MOH & HAAD/DOH licensed hospitals in Dubai & Abu Dhabi." },
  { name: "Qatar", flag: "🇶🇦", detail: "Hamad & private medical centers with tax-free packages." },
  { name: "Australia", flag: "🇦🇺", detail: "AHPRA / OBA pathways with employer-sponsored relocation." },
  { name: "Germany", flag: "🇩🇪", detail: "Hospital & aged-care nursing with language support." },
  { name: "Georgia", flag: "🇬🇪", detail: "Clinical & medical center placements." },
];

export default function NursingJobsPage() {
  return (
    <div className="bg-[#F4F7FB] pb-16">
      <section className="grad-navy-blue py-16 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F7D06A] px-3.5 py-1 text-xs font-bold uppercase text-[#0B2545]">
              <Stethoscope className="h-4 w-4" /> Global Healthcare Gateways
            </span>
            <h1 className="mt-4 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold text-white sm:text-5xl">
              Empowering Your Nursing Career
            </h1>
            <p className="mt-4 text-base text-[#E6F1FF]/90">
              Global Nursing Placement Excellence across UAE, Qatar, Australia, Germany &amp; Georgia with DHA/MOH/HAAD licensing, DataFlow verification, and full relocation support.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/apply?package=affordable" className="grad-gold rounded-xl px-6 py-3 text-sm font-bold text-[#0B2545]">
                Apply Now
              </Link>
              <Link href="/training" className="rounded-xl border border-white/25 px-6 py-3 text-sm font-bold text-white">
                Licensing &amp; DataFlow Prep
              </Link>
            </div>
          </div>
          <img
            src="/images/nursing_professional.png"
            alt="Global Nursing Careers"
            className="w-full rounded-3xl object-cover shadow-xl"
          />
        </div>
      </section>

      <section className="mx-auto mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Full Support System",
              points: ["DHA / MOH / HAAD exam guidance", "DataFlow primary source verification", "Visa & MOFA attestation"],
            },
            {
              title: "Candidate Benefits",
              points: ["Tax-free salary packages", "Accommodation or housing allowance", "Medical insurance & annual leave"],
            },
            {
              title: "Exclusive Extras",
              points: ["ATS-friendly Nursing CV & Portfolio", "Mock clinical & HR interviews", "Airport pickup & onboarding"],
            },
          ].map((box) => (
            <div key={box.title} className="rounded-2xl bg-white p-7 shadow-sm">
              <h3 className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-[#0B2545]">{box.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                {box.points.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C99700]" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-3xl bg-white p-8 shadow-sm">
          <h2 className="flex items-center gap-2 font-[family-name:var(--font-montserrat)] text-2xl font-extrabold text-[#0B2545]">
            <Globe2 className="h-6 w-6 text-[#1E5AA8]" /> Global Healthcare Destinations
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {DESTINATIONS.map((d) => (
              <div key={d.name} className="rounded-2xl bg-[#F4F7FB] p-4">
                <div className="text-2xl">{d.flag}</div>
                <div className="mt-2 font-[family-name:var(--font-montserrat)] text-sm font-bold text-[#0B2545]">{d.name}</div>
                <p className="mt-1 text-xs text-slate-600">{d.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
