export default function PrivacyPage() {
  return (
    <div className="bg-[#F4F7FB] py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white p-8 shadow-sm sm:p-12">
          <span className="inline-block rounded-full bg-[#E6F1FF] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
            Data Protection
          </span>
          <h1 className="mt-4 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold text-[#0B2545]">
            Privacy Policy
          </h1>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600">
            <p>
              StepUp Career Solutions collects personal, educational, and career information solely to evaluate program eligibility, prepare CVs/portfolios, coordinate authorized services, and communicate application updates.
            </p>
            <p>
              We do not publish passport, identity, or private contact information on public portfolio pages without explicit candidate consent. Candidates may request updates, hiding, or deletion of their data at any time.
            </p>
            <p>
              All candidate records are restricted to authorized coordinators and protected under applicable data protection requirements.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
