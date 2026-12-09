import Link from "next/link";
import { Briefcase, FileCheck2, GraduationCap, PlaneTakeoff, CheckCircle2 } from "lucide-react";

const SERVICES = [
  {
    icon: Briefcase,
    title: "International Recruitment",
    desc: "Direct placement with leading hospitals, transport fleets, and hospitality groups in the UAE and Australia.",
    points: ["Direct employer interviews", "Verified contract terms", "Competitive tax-free packages"],
  },
  {
    icon: GraduationCap,
    title: "Licensing & Exam Support",
    desc: "Step-by-step guidance for DHA, MOH, HAAD/DOH healthcare exams and Dubai RTA driver assessments.",
    points: ["DataFlow verification", "Prometric exam prep", "RTA road & theory coaching"],
  },
  {
    icon: FileCheck2,
    title: "Visa & Documentation",
    desc: "Complete attestation, medical clearance, work permit, and visa filing handled by specialists.",
    points: ["MOFA & embassy attestation", "Employment visa processing", "Zero paperwork hassle"],
  },
  {
    icon: PlaneTakeoff,
    title: "Pre-Departure & Relocation",
    desc: "Orientation, flight coordination, airport pickup, and initial accommodation setup.",
    points: ["Airport reception", "Shared/private housing", "Bank & Emirates ID setup"],
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-[#F4F7FB] py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-[#E6F1FF] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
            Our Services
          </span>
          <h1 className="mt-4 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold text-[#0B2545] sm:text-5xl">
            End-to-End Career Solutions
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
            Everything you need to move from application to arrival with confidence.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="rounded-2xl border border-[#8A93A2]/20 bg-white p-8 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E6F1FF] text-[#1E5AA8]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-[family-name:var(--font-montserrat)] text-xl font-bold text-[#0B2545]">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{s.desc}</p>
                <ul className="mt-5 space-y-2">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5 text-sm font-medium text-[#0B2545]">
                      <CheckCircle2 className="h-4 w-4 text-[#C99700]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link href="/contact" className="grad-gold inline-block rounded-xl px-7 py-3.5 text-sm font-bold text-[#0B2545]">
            Book a Free Consultation
          </Link>
        </div>
      </div>
    </div>
  );
}
