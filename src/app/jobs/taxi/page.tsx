import Link from "next/link";
import { CheckCircle2, Car } from "lucide-react";

export default function TaxiJobsPage() {
  return (
    <div className="bg-[#F4F7FB] pb-16">
      <section className="grad-navy-blue py-16 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F7D06A] px-3.5 py-1 text-xs font-bold uppercase text-[#0B2545]">
              <Car className="h-4 w-4" /> Dubai Transportation Network
            </span>
            <h1 className="mt-4 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold text-white sm:text-5xl">
              Drive Your Future Forward
            </h1>
            <p className="mt-4 text-base text-[#E6F1FF]/90">
              Dubai RTA Taxi &amp; Fleet Driver opportunities and Australia Logistics pathways with RTA training, license conversion, and 2-year renewable employment support.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/apply?package=affordable" className="grad-gold rounded-xl px-6 py-3 text-sm font-bold text-[#0B2545]">
                Apply Now
              </Link>
              <Link href="/packages/standard" className="rounded-xl border border-white/25 px-6 py-3 text-sm font-bold text-white">
                Explore UAE Packages
              </Link>
            </div>
          </div>
          <img
            src="/images/taxi_driver.png"
            alt="Dubai RTA Taxi Driver"
            className="w-full rounded-3xl object-cover shadow-xl"
          />
        </div>
      </section>

      <section className="mx-auto mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Job Features",
              points: ["Dubai RTA Taxi & Limousine fleets", "High commission + base structure", "Modern air-conditioned fleet"],
            },
            {
              title: "Support Benefits",
              points: ["RTA theory & road test guidance", "English & navigation readiness", "Accommodation & NOL transport help"],
            },
            {
              title: "Stability Extras",
              points: ["2-year renewable residence visa", "Medical insurance & vehicle maintenance", "Australia Logistics growth pathway"],
            },
          ].map((box) => (
            <div key={box.title} className="rounded-2xl bg-white p-7 shadow-sm">
              <h3 className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-[#0B2545]">{box.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                {box.points.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C99700]" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
