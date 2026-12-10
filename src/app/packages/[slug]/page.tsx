import Link from "next/link";
import { notFound } from "next/navigation";
import {
  PACKAGES,
  PackageSlug,
  CAREER_SECTORS,
  BRIEF_FAQS,
  TERMS_ITEMS,
} from "@/data/career-data";
import {
  CheckCircle2,
  XCircle,
  Plane,
  Home,
  Utensils,
  Train,
  FileText,
  Globe,
  Mic,
  CalendarClock,
  Compass,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";

export function generateStaticParams() {
  return [{ slug: "standard" }, { slug: "affordable" }, { slug: "premium" }];
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = PACKAGES[slug as PackageSlug];
  if (!pkg) return notFound();

  const hasFood = slug !== "affordable";
  const hasScheduling = slug === "affordable";

  return (
    <div className="bg-[#F4F7FB] pb-24">
      {/* Breadcrumb + Hero */}
      <section className="grad-navy-blue py-14 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <nav className="mb-6 flex items-center gap-2 text-xs text-[#E6F1FF]/80">
            <Link href="/" className="hover:text-[#F7D06A]">Home</Link>
            <span>/</span>
            <Link href="/#packages" className="hover:text-[#F7D06A]">Packages</Link>
            <span>/</span>
            <span className="font-semibold text-[#F7D06A]">{pkg.name}</span>
          </nav>

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-[#F7D06A] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B2545]">
                {pkg.badge} · {pkg.visaType}
              </span>
              <h1 className="mt-4 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold text-white sm:text-5xl">
                {pkg.name}
              </h1>
              <p className="mt-2 text-lg font-semibold text-[#F7D06A]">{pkg.subtitle}</p>
              <p className="mt-4 text-base leading-relaxed text-[#E6F1FF]/90">{pkg.summary}</p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-md lg:min-w-[280px]">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#E6F1FF]/80">
                Program Fee
              </div>
              <div className="mt-1 font-[family-name:var(--font-montserrat)] text-4xl font-extrabold text-[#F7D06A]">
                {pkg.price}
              </div>
              <div className="mt-1 text-xs text-[#E6F1FF]/80">{pkg.visaType}</div>
              <Link
                href={`/apply?package=${pkg.slug}`}
                className="grad-gold mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-[#0B2545] transition hover:opacity-95"
              >
                Apply Now <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Inclusion Summary */}
      <section className="mx-auto mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <h2 className="font-[family-name:var(--font-montserrat)] text-2xl font-extrabold text-[#0B2545]">
            Package Inclusion Summary
          </h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {pkg.inclusions.map((inc) => (
              <div key={inc} className="flex items-start gap-3 rounded-xl bg-[#F4F7FB] p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1E5AA8]" />
                <span className="text-sm font-medium text-[#0B2545]">{inc}</span>
              </div>
            ))}
          </div>
          {pkg.disclaimer && (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#C99700]/40 bg-[#F7D06A]/15 p-4 text-xs text-[#0B2545]">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#C99700]" />
              <span>{pkg.disclaimer}</span>
            </div>
          )}
        </div>
      </section>

      {/* Individual Service Sections */}
      <section className="mx-auto mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-[family-name:var(--font-montserrat)] text-2xl font-extrabold text-[#0B2545]">
          How Each Service Works
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {/* 01 Visa */}
          <div className="rounded-2xl border border-[#8A93A2]/20 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F1FF] text-[#1E5AA8]">
                <Plane className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-[#0B2545]">
                  01. UAE Visa Assistance
                </h3>
                <span className="text-xs font-semibold text-[#C99700]">{pkg.visaType}</span>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-600">
              Application assistance, document verification, visa status updates, and pre-departure guidance. Note: No employment on a visit visa; work authorization is required before starting employment.
            </p>
          </div>

          {/* 02 Accommodation */}
          <div className="rounded-2xl border border-[#8A93A2]/20 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F1FF] text-[#1E5AA8]">
                <Home className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-[#0B2545]">
                  02. Accommodation – 2 Months
                </h3>
                <span className="text-xs font-semibold text-[#C99700]">Included</span>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-600">
              Proposed furnished shared accommodation with individual bed space, air conditioning, Wi-Fi, shared kitchen &amp; bathroom, electricity, and water according to confirmed arrangements.
            </p>
          </div>

          {/* 03 Food */}
          <div className="rounded-2xl border border-[#8A93A2]/20 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F1FF] text-[#1E5AA8]">
                {hasFood ? <Utensils className="h-5 w-5" /> : <XCircle className="h-5 w-5 text-[#8A93A2]" />}
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-[#0B2545]">
                  03. Food &amp; Meal Services
                </h3>
                <span className="text-xs font-semibold text-[#C99700]">
                  {hasFood ? "1 Month Included" : "Not Included in Affordable Package"}
                </span>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-600">
              {hasFood
                ? "Proposed Indian-style vegetarian and non-vegetarian meals with scheduled delivery or collection for 1 month according to the confirmed meal plan."
                : "Food is not included in the Affordable Package under the current package structure. Candidates manage meals independently or via optional add-ons."}
            </p>
          </div>

          {/* 04 Transportation */}
          <div className="rounded-2xl border border-[#8A93A2]/20 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F1FF] text-[#1E5AA8]">
                <Train className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-[#0B2545]">
                  04. Transportation – 1 Month
                </h3>
                <span className="text-xs font-semibold text-[#C99700]">Included</span>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-600">
              Proposed NOL card assistance, preloaded transport allowance, Dubai Metro &amp; bus orientation, and interview route guidance.
            </p>
          </div>

          {/* 05 CV */}
          <div className="rounded-2xl border border-[#8A93A2]/20 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F1FF] text-[#1E5AA8]">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-[#0B2545]">
                  05. Standard Professional CV
                </h3>
                <span className="text-xs font-semibold text-[#C99700]">ATS-Friendly PDF &amp; Editable</span>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-600">
              ATS-friendly formatting, career summary, industry-specific keywords, and editable formats tailored to your target UAE job role.
            </p>
          </div>

          {/* 06 Portfolio */}
          <div className="rounded-2xl border border-[#8A93A2]/20 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F1FF] text-[#1E5AA8]">
                <Globe className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-[#0B2545]">
                  06. Digital Portfolio CV
                </h3>
                <Link href="/portfolio" className="text-xs font-semibold text-[#1E5AA8] underline">
                  Preview Sample Portfolio →
                </Link>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-600">
              Shareable personal website with About Me, Skills, Projects, Certificates, downloadable CV, and mobile-friendly layout.
            </p>
          </div>

          {/* 07 Mock Interviews */}
          <div className="rounded-2xl border border-[#8A93A2]/20 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F1FF] text-[#1E5AA8]">
                <Mic className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-[#0B2545]">
                  07. Mock Interviews &amp; Prep
                </h3>
                <span className="text-xs font-semibold text-[#C99700]">Included</span>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-600">
              Simulated HR and role-specific interviews, English communication, body language, salary discussion practice, and individual feedback.
            </p>
          </div>

          {/* 08 / 09 Coordination & Guidance */}
          <div className="rounded-2xl border border-[#8A93A2]/20 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F1FF] text-[#1E5AA8]">
                {hasScheduling ? <CalendarClock className="h-5 w-5" /> : <Compass className="h-5 w-5" />}
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-[#0B2545]">
                  {hasScheduling ? "08. Interview Coordination & Guidance" : "08. Career Guidance & Job Search"}
                </h3>
                <span className="text-xs font-semibold text-[#C99700]">Included</span>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-600">
              {hasScheduling
                ? "Interview coordination through compliant, licensed channels alongside LinkedIn optimization, portal registration, and offer verification guidance. No interview or job guarantee."
                : "Profile assessment, UAE job portal registration, LinkedIn optimization, salary expectation guidance, and offer verification support."}
            </p>
          </div>
        </div>
      </section>

      {/* Career Sectors */}
      <section className="mx-auto mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <h2 className="font-[family-name:var(--font-montserrat)] text-xl font-extrabold text-[#0B2545]">
            Areas of Career Guidance
          </h2>
          <p className="mt-1 text-xs text-[#8A93A2]">
            These are areas of career guidance, not a list of confirmed vacancies.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {CAREER_SECTORS.map((sec) => (
              <span
                key={sec}
                className="rounded-full border border-[#1E5AA8]/20 bg-[#E6F1FF]/60 px-3.5 py-1.5 text-xs font-semibold text-[#0B2545]"
              >
                {sec}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs & Terms */}
      <section className="mx-auto mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="font-[family-name:var(--font-montserrat)] text-xl font-extrabold text-[#0B2545]">
              Package FAQs
            </h2>
            <div className="mt-5 space-y-4">
              {BRIEF_FAQS.map((f) => (
                <div key={f.q} className="border-b border-[#8A93A2]/15 pb-3 last:border-none">
                  <div className="text-sm font-bold text-[#0B2545]">{f.q}</div>
                  <div className="mt-1 text-xs text-slate-600">{f.a}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="font-[family-name:var(--font-montserrat)] text-xl font-extrabold text-[#0B2545]">
              Key Terms &amp; Disclaimers
            </h2>
            <ul className="mt-5 space-y-2.5 text-xs text-slate-600">
              {TERMS_ITEMS.slice(0, 8).map((t, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="font-bold text-[#C99700]">{String(idx + 1).padStart(2, "0")}.</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <Link href="/terms" className="mt-4 inline-block text-xs font-bold text-[#1E5AA8] underline">
              Read Full Terms &amp; Conditions →
            </Link>
          </div>
        </div>
      </section>

      {/* Sticky Apply Now Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#8A93A2]/25 bg-white/95 px-4 py-3 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-[#8A93A2]">{pkg.name}</div>
            <div className="font-[family-name:var(--font-montserrat)] text-lg font-extrabold text-[#0B2545]">
              {pkg.price} <span className="text-xs font-medium text-[#1E5AA8]">· {pkg.visaType}</span>
            </div>
          </div>
          <Link
            href={`/apply?package=${pkg.slug}`}
            className="grad-navy-blue rounded-xl px-6 py-3 text-sm font-bold text-white shadow-md transition hover:opacity-95"
          >
            Apply Now
          </Link>
        </div>
      </div>
    </div>
  );
}
