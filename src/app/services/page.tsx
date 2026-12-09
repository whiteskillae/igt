import Link from "next/link";

const SERVICES = [
  {
    title: "International Recruitment",
    desc: "Direct placement with leading hospitals, transport fleets, and hospitality groups in the UAE and Australia.",
  },
  {
    title: "Licensing & Exam Support",
    desc: "Step-by-step guidance for DHA, MOH, HAAD/DOH healthcare exams and Dubai RTA driver assessments.",
  },
  {
    title: "Visa & Documentation",
    desc: "Complete attestation, medical clearance, work permit, and visa filing handled by specialists.",
  },
  {
    title: "Pre-Departure & Relocation",
    desc: "Orientation, flight coordination, airport pickup, and initial accommodation setup.",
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
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SERVICES.map((s) => (
            <div key={s.title} className="rounded-2xl border border-[#8A93A2]/20 bg-white p-8 shadow-sm">
              <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-[#0B2545]">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{s.desc}</p>
            </div>
          ))}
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
