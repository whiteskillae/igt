import Link from "next/link";

export default function EmployersPage() {
  return (
    <div className="bg-[#F4F7FB] py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white p-8 shadow-sm sm:p-12">
          <span className="inline-block rounded-full bg-[#F7D06A]/30 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0B2545]">
            For Employers
          </span>
          <h1 className="mt-4 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold text-[#0B2545] sm:text-5xl">
            Hire Pre-Vetted Global Talent
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Partner with StepUp Career Solutions to source licensed nurses, certified drivers, and skilled tradespeople ready for immediate deployment.
          </p>
          <div className="mt-10">
            <Link href="/contact" className="grad-navy-blue inline-block rounded-xl px-6 py-3 text-sm font-bold text-white">
              Request Talent Shortlist
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
