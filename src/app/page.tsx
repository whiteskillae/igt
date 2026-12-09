import ColdEmailCrowdHero from "@/components/ui/cold-email-crowd-hero";
import Link from "next/link";
import { Stethoscope, Car, Globe2, ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";

const PATHWAYS = [
  {
    icon: Stethoscope,
    title: "UAE Healthcare & Nursing",
    desc: "DHA, MOH & HAAD licensing guidance, hospital interviews, and tax-free salary packages in Dubai & Abu Dhabi.",
    href: "/candidates",
    badge: "High Demand",
  },
  {
    icon: Car,
    title: "Dubai RTA Taxi Drivers",
    desc: "Complete RTA training, license conversion, accommodation support, and fast-track fleet onboarding.",
    href: "/candidates",
    badge: "Fast Track",
  },
  {
    icon: Globe2,
    title: "Australia Skilled Pathways",
    desc: "482 & 186 employer-sponsored roles across hospitality, logistics, construction, and healthcare.",
    href: "/candidates",
    badge: "PR Pathway",
  },
];

const STATS = [
  { value: "2,500+", label: "Candidates Placed" },
  { value: "120+", label: "Verified Employers" },
  { value: "98%", label: "Visa Approval Rate" },
  { value: "14 Days", label: "Average Shortlist" },
];

export default function HomePage() {
  return (
    <div>
      <ColdEmailCrowdHero />

      {/* Stats Bar */}
      <section className="bg-[#0B2545] py-12 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-[family-name:var(--font-montserrat)] text-3xl font-extrabold text-[#F7D06A] sm:text-4xl">
                {s.value}
              </div>
              <div className="mt-1 text-sm font-medium text-[#E6F1FF]/80">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Career Pathways */}
      <section className="bg-[#F4F7FB] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-[#E6F1FF] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
              Global Opportunities
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold text-[#0B2545] sm:text-4xl">
              Your Next Career Step Starts Here
            </h2>
            <p className="mt-3 text-base text-[#8A93A2]">
              Specialized international recruitment with end-to-end documentation, licensing, and relocation support.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {PATHWAYS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-[#8A93A2]/20 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:border-[#C99700] hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E6F1FF] text-[#1E5AA8] transition group-hover:bg-[#0B2545] group-hover:text-[#F7D06A]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-[#F7D06A]/30 px-3 py-1 text-xs font-bold text-[#0B2545]">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="mt-6 font-[family-name:var(--font-montserrat)] text-xl font-bold text-[#0B2545]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                  <Link
                    href={item.href}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#1E5AA8] hover:text-[#C99700]"
                  >
                    Explore Pathway <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why StepUp */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E6F1FF] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
              <ShieldCheck className="h-4 w-4 text-[#C99700]" /> Ethical &amp; Transparent
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold text-[#0B2545] sm:text-4xl">
              Why Professionals Trust StepUp Career Solutions
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              We eliminate guesswork from international relocation. From credential verification to airport pickup, our team guides you at every milestone.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "100% verified overseas employers & direct contracts",
                "Dedicated DHA / MOH / RTA exam & licensing prep",
                "Transparent visa processing with zero hidden surprises",
                "Post-arrival accommodation & onboarding assistance",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm font-medium text-[#0B2545]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C99700]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grad-navy-blue rounded-3xl p-8 text-white shadow-xl sm:p-10">
            <h3 className="font-[family-name:var(--font-montserrat)] text-2xl font-bold text-[#F7D06A]">
              Ready to Step Up?
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#E6F1FF]/90">
              Submit your profile today and our recruitment specialists will match you with active openings in the UAE or Australia.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/candidates"
                className="grad-gold rounded-xl px-6 py-3 text-sm font-bold text-[#0B2545] transition hover:opacity-95"
              >
                Apply Now
              </Link>
              <Link
                href="/contact"
                className="rounded-xl border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Talk to an Advisor
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
