import Link from "next/link";
import { ShieldCheck, Globe2, Award, Users } from "lucide-react";

const VALUES = [
  { icon: ShieldCheck, title: "100% Ethical Recruitment", desc: "Zero hidden fees, transparent employment contracts, and verified overseas employers." },
  { icon: Globe2, title: "UAE & Australia Reach", desc: "Direct partnerships with leading hospitals, RTA taxi fleets, and Australian sponsors." },
  { icon: Award, title: "Licensing Excellence", desc: "Dedicated coaching for DHA, MOH, HAAD/DOH healthcare exams and Dubai RTA assessments." },
  { icon: Users, title: "End-to-End Relocation", desc: "From document attestation and visa filing to airport pickup and accommodation." },
];

export default function AboutPage() {
  return (
    <div className="bg-[#F4F7FB] py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white p-8 shadow-sm sm:p-12">
          <span className="inline-block rounded-full bg-[#E6F1FF] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
            About Us
          </span>
          <h1 className="mt-4 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold text-[#0B2545] sm:text-5xl">
            StepUp Career Solutions
          </h1>
          <p className="mt-2 text-lg font-semibold text-[#C99700]">
            Your Career. Your Next Step.
          </p>
          <p className="mt-6 text-base leading-relaxed text-slate-600">
            StepUp Career Solutions is a premier international recruitment and career consultancy connecting skilled professionals with verified employers across the UAE and Australia. We specialize in healthcare (registered nurses &amp; allied health), transportation (Dubai RTA taxi &amp; fleet drivers), and skilled trade pathways.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Our dedicated team of licensing advisors, visa specialists, and employer relations managers ensures every candidate transitions smoothly from local qualification to international career success.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl bg-[#E6F1FF]/60 p-6">
              <h3 className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-[#0B2545]">
                Our Mission
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                To empower global talent with transparent, ethical, and life-changing career opportunities abroad.
              </p>
            </div>
            <div className="rounded-2xl bg-[#F7D06A]/25 p-6">
              <h3 className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-[#0B2545]">
                Our Vision
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                To be the most trusted bridge between ambitious professionals and world-class employers.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="rounded-2xl border border-[#8A93A2]/20 bg-[#F4F7FB] p-6">
                  <Icon className="h-7 w-7 text-[#1E5AA8]" />
                  <h4 className="mt-4 font-[family-name:var(--font-montserrat)] text-base font-bold text-[#0B2545]">
                    {v.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{v.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10">
            <Link
              href="/contact"
              className="grad-navy-blue inline-block rounded-xl px-6 py-3 text-sm font-bold text-white"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
