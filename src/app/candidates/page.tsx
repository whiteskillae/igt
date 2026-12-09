import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

const ROLES = [
  {
    title: "UAE Registered Nurses (DHA / MOH / HAAD)",
    location: "Dubai & Abu Dhabi, UAE",
    salary: "Tax-Free AED 7,000 – 14,000/mo",
    perks: ["Free accommodation or housing allowance", "Annual paid leave & flight tickets", "Full medical insurance"],
  },
  {
    title: "Dubai RTA Taxi & Fleet Drivers",
    location: "Dubai, UAE",
    salary: "AED 4,500 – 8,500/mo (Commission + Base)",
    perks: ["RTA license & training support", "Company-provided vehicle & maintenance", "2-year renewable employment visa"],
  },
  {
    title: "Australia Skilled Pathways (482 / 186)",
    location: "Melbourne, Sydney & Regional",
    salary: "AUD 70,000 – 110,000/year",
    perks: ["Hospitality, Logistics, Trades & Care", "Employer-sponsored work visa", "Clear pathway to Permanent Residency"],
  },
];

export default function CandidatesPage() {
  return (
    <div className="bg-[#F4F7FB] py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white p-8 shadow-sm sm:p-12">
          <span className="inline-block rounded-full bg-[#E6F1FF] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
            For Candidates
          </span>
          <h1 className="mt-4 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold text-[#0B2545] sm:text-5xl">
            Launch Your International Career
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-600">
            Explore verified openings in UAE Healthcare, Dubai RTA Transport, and Australia Skilled Migration.
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {ROLES.map((role) => (
              <div key={role.title} className="flex flex-col justify-between rounded-2xl border border-[#8A93A2]/20 bg-[#F4F7FB] p-6">
                <div>
                  <span className="inline-block rounded-full bg-[#F7D06A]/35 px-3 py-1 text-xs font-bold text-[#0B2545]">
                    {role.location}
                  </span>
                  <h3 className="mt-4 font-[family-name:var(--font-montserrat)] text-lg font-bold text-[#0B2545]">
                    {role.title}
                  </h3>
                  <p className="mt-2 text-sm font-bold text-[#1E5AA8]">{role.salary}</p>
                  <ul className="mt-4 space-y-2">
                    {role.perks.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-xs text-slate-600">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C99700]" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/contact"
                  className="grad-navy-blue mt-6 block rounded-xl py-2.5 text-center text-sm font-bold text-white"
                >
                  Apply for This Role
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
