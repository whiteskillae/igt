const FAQS = [
  {
    q: "How long does the UAE nursing or taxi driver placement process take?",
    a: "Typically 4 to 8 weeks depending on licensing (DHA/MOH/RTA) and document attestation.",
  },
  {
    q: "Are the employers verified?",
    a: "Yes, every hospital, transport company, and Australian sponsor is thoroughly vetted before we list any role.",
  },
  {
    q: "Do you assist with visa and relocation?",
    a: "Yes, we provide end-to-end visa filing, pre-departure orientation, and arrival support.",
  },
];

export default function FaqPage() {
  return (
    <div className="bg-[#F4F7FB] py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-center font-[family-name:var(--font-montserrat)] text-3xl font-extrabold text-[#0B2545] sm:text-5xl">
          Frequently Asked Questions
        </h1>
        <div className="mt-10 space-y-4">
          {FAQS.map((f) => (
            <div key={f.q} className="rounded-2xl border border-[#8A93A2]/20 bg-white p-6 shadow-sm">
              <h3 className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-[#0B2545]">{f.q}</h3>
              <p className="mt-2 text-sm text-slate-600">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
