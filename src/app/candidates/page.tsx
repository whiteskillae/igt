import Link from "next/link";

export default function CandidatesPage() {
  return (
    <div className="bg-[#F4F7FB] py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white p-8 shadow-sm sm:p-12">
          <span className="inline-block rounded-full bg-[#E6F1FF] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
            For Candidates
          </span>
          <h1 className="mt-4 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold text-[#0B2545] sm:text-5xl">
            Launch Your International Career
          </h1>
          <p className="mt-4 text-base text-slate-600">
            Explore verified openings in UAE Healthcare, Dubai RTA Transport, and Australia Skilled Migration.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              { title: "UAE Nursing", info: "Tax-free salary + accommodation + medical" },
              { title: "Dubai Taxi Drivers", info: "RTA training + high commission + visa" },
              { title: "Australia Skilled", info: "482/186 sponsorship + PR pathway" },
            ].map((role) => (
              <div key={role.title} className="rounded-2xl border border-[#8A93A2]/20 bg-[#F4F7FB] p-6">
                <h3 className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-[#0B2545]">{role.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{role.info}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link href="/contact" className="grad-navy-blue inline-block rounded-xl px-6 py-3 text-sm font-bold text-white">
              Submit Your Application
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
