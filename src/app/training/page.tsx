import Link from "next/link";
import { GraduationCap, FileCheck2, MessageSquare, Compass, Languages, PlaneTakeoff } from "lucide-react";

const MODULES = [
  { icon: GraduationCap, title: "Licensing Exam Preparation", desc: "Focused coaching for DHA, MOH, HAAD/DOH Prometric exams and Dubai RTA assessments." },
  { icon: FileCheck2, title: "DataFlow Verification", desc: "End-to-end Primary Source Verification (PSV) and credential attestation guidance." },
  { icon: MessageSquare, title: "Communication Skills", desc: "Interview English, self-introduction, body language, and salary negotiation practice." },
  { icon: Compass, title: "Career Readiness", desc: "ATS-friendly CV crafting, digital portfolio building, and LinkedIn optimization." },
  { icon: Languages, title: "Language Training", desc: "IELTS / OET / workplace English & basic Arabic orientation for GCC roles." },
  { icon: PlaneTakeoff, title: "Pre-Departure Support", desc: "UAE laws, cultural orientation, NOL card transit guide, and arrival checklist." },
];

export default function TrainingPage() {
  return (
    <div className="bg-[#F4F7FB] py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-[#E6F1FF] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
            Training &amp; Preparation
          </span>
          <h1 className="mt-4 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold text-[#0B2545] sm:text-5xl">
            Specialized Training &amp; Professional Support
          </h1>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((m) => {
            const Icon = m.icon;
            return (
              <div key={m.title} className="rounded-2xl bg-white p-7 shadow-sm">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F1FF] text-[#1E5AA8]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-montserrat)] text-lg font-bold text-[#0B2545]">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{m.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link href="/packages/affordable" className="grad-navy-blue inline-block rounded-xl px-7 py-3.5 text-sm font-bold text-white">
            Explore UAE Career Packages
          </Link>
        </div>
      </div>
    </div>
  );
}
