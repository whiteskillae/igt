import Link from "next/link";
import { Globe2 } from "lucide-react";

const SECTORS = [
  {
    title: "Construction & Trades",
    img: "/images/australia_construction.png",
    desc: "Carpenters, electricians, plumbers, welders, and site supervisors across Melbourne & Sydney.",
  },
  {
    title: "Hospitality & Culinary",
    img: "/images/australia_hospitality.png",
    desc: "Chefs, cooks, restaurant managers, and hotel staff under Subclass 482 & 186 pathways.",
  },
  {
    title: "Logistics & Warehousing",
    img: "/images/australia_logistics.png",
    desc: "Heavy vehicle drivers, forklift operators, and supply chain coordinators.",
  },
  {
    title: "Supermarket & Retail",
    img: "/images/australia_supermarket.png",
    desc: "Store supervisors, retail managers, and inventory specialists.",
  },
];

export default function AustraliaJobsPage() {
  return (
    <div className="bg-[#F4F7FB] pb-16">
      <section className="grad-navy-blue py-16 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F7D06A] px-3.5 py-1 text-xs font-bold uppercase text-[#0B2545]">
              <Globe2 className="h-4 w-4" /> Australia Skilled Migration
            </span>
            <h1 className="mt-4 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold text-white sm:text-5xl">
              Multi-Sector Career Pathways in Australia
            </h1>
            <p className="mt-4 text-base text-[#E6F1FF]/90">
              Employer-sponsored Subclass 482 &amp; 186 opportunities across Construction, Hospitality, Logistics, and Retail with PR guidance.
            </p>
            <div className="mt-6">
              <Link href="/contact" className="grad-gold inline-block rounded-xl px-6 py-3 text-sm font-bold text-[#0B2545]">
                Check Eligibility
              </Link>
            </div>
          </div>
          <img
            src="/images/australia_jobs_hero.png"
            alt="Australia Jobs"
            className="w-full rounded-3xl object-cover shadow-xl"
          />
        </div>
      </section>

      <section className="mx-auto mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          {SECTORS.map((s) => (
            <div key={s.title} className="overflow-hidden rounded-3xl bg-white shadow-sm">
              <img src={s.img} alt={s.title} className="h-56 w-full object-cover" />
              <div className="p-6">
                <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-[#0B2545]">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
                <Link href="/contact" className="mt-4 inline-block text-sm font-bold text-[#1E5AA8] hover:text-[#C99700]">
                  Inquire About {s.title} →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
