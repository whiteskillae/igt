import { TERMS_ITEMS } from "@/data/career-data";

export default function TermsPage() {
  return (
    <div className="bg-[#F4F7FB] py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white p-8 shadow-sm sm:p-12">
          <span className="inline-block rounded-full bg-[#E6F1FF] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
            Legal &amp; Compliance
          </span>
          <h1 className="mt-4 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold text-[#0B2545]">
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-xs text-[#8A93A2]">
            StepUp Career Solutions · UAE Career Program
          </p>
          <ol className="mt-8 space-y-4 text-sm leading-relaxed text-slate-700">
            {TERMS_ITEMS.map((item, i) => (
              <li key={i} className="flex gap-3">
                <span className="font-bold text-[#C99700]">{String(i + 1).padStart(2, "0")}.</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
