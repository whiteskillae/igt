export default function ContactPage() {
  return (
    <div className="bg-[#F4F7FB] py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white p-8 shadow-sm sm:p-12">
          <span className="inline-block rounded-full bg-[#E6F1FF] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
            Contact Us
          </span>
          <h1 className="mt-4 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold text-[#0B2545] sm:text-4xl">
            Start Your Journey Today
          </h1>
          <form className="mt-8 space-y-5">
            <div>
              <label className="block text-sm font-semibold text-[#0B2545]">Full Name</label>
              <input
                type="text"
                placeholder="Your full name"
                className="mt-1.5 w-full rounded-xl border border-[#8A93A2]/30 px-4 py-3 text-sm focus:border-[#1E5AA8] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0B2545]">Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-xl border border-[#8A93A2]/30 px-4 py-3 text-sm focus:border-[#1E5AA8] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0B2545]">Target Role / Country</label>
              <input
                type="text"
                placeholder="e.g., UAE Nurse, Dubai Taxi Driver, Australia Skilled"
                className="mt-1.5 w-full rounded-xl border border-[#8A93A2]/30 px-4 py-3 text-sm focus:border-[#1E5AA8] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="grad-navy-blue w-full rounded-xl py-3.5 text-sm font-bold text-white transition hover:opacity-95"
            >
              Send Inquiry
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
