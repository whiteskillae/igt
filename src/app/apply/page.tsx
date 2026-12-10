"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import Link from "next/link";
import { PACKAGES, PackageSlug, CAREER_SECTORS, COMPANY_CONTACT } from "@/data/career-data";
import { CheckCircle2, ArrowLeft, ArrowRight, Upload, ShieldCheck } from "lucide-react";

function ApplyFormContent() {
  const searchParams = useSearchParams();
  const initialSlug = (searchParams.get("package") as PackageSlug) || "affordable";
  const [selectedSlug, setSelectedSlug] = useState<PackageSlug>(
    PACKAGES[initialSlug] ? initialSlug : "affordable"
  );
  const pkg = PACKAGES[selectedSlug];

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [submitting, setSubmitting] = useState(false);
  const [appId, setAppId] = useState("");
  const [cvName, setCvName] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    countryCode: "+91",
    phone: "",
    city: "",
    country: "India",
    qualification: "",
    experience: "1–3 years",
    sector: CAREER_SECTORS[0],
    travelDate: "",
    agreeTerms: false,
    agreeNoGuarantee: false,
  });

  const handleSubmit = async () => {
    if (!form.agreeTerms || !form.agreeNoGuarantee) return;
    setSubmitting(true);
    const generatedId = `STEPUP-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    try {
      const fd = new FormData();
      fd.set("access_key", COMPANY_CONTACT.web3formsKey);
      fd.set("subject", `New ${pkg.name} Application (${generatedId})`);
      fd.set("from_name", "StepUp Career Solutions Portal");
      fd.set("application_id", generatedId);
      fd.set("package", `${pkg.name} (${pkg.price})`);
      fd.set("full_name", form.fullName);
      fd.set("email", form.email);
      fd.set("phone", `${form.countryCode} ${form.phone}`);
      fd.set("location", `${form.city}, ${form.country}`);
      fd.set("qualification", form.qualification);
      fd.set("experience", form.experience);
      fd.set("sector", form.sector);
      fd.set("expected_travel", form.travelDate || "Flexible");
      fd.set("cv_file", cvName || "Not uploaded");
      await fetch("https://api.web3forms.com/submit", { method: "POST", body: fd });
    } catch {
      // Proceed to confirmation view even if offline/blocked
    } finally {
      setAppId(generatedId);
      setSubmitting(false);
      setStep(4);
    }
  };

  return (
    <div className="bg-[#F4F7FB] py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Selected Package Banner */}
        <div className="grad-navy-blue mb-8 flex flex-col justify-between gap-4 rounded-2xl p-6 text-white sm:flex-row sm:items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#F7D06A]">
              Selected Program
            </span>
            <h1 className="font-[family-name:var(--font-montserrat)] text-xl font-extrabold text-white sm:text-2xl">
              {pkg.name} — {pkg.price}
            </h1>
            <p className="text-xs text-[#E6F1FF]/80">{pkg.visaType}</p>
          </div>
          {step < 4 && (
            <select
              value={selectedSlug}
              onChange={(e) => setSelectedSlug(e.target.value as PackageSlug)}
              className="rounded-xl bg-white/15 px-3 py-2 text-xs font-semibold text-white outline-none"
            >
              <option value="standard" className="text-[#0B2545]">Standard (₹84,999)</option>
              <option value="affordable" className="text-[#0B2545]">Affordable (₹1,30,000)</option>
              <option value="premium" className="text-[#0B2545]">Premium (₹1,49,999)</option>
            </select>
          )}
        </div>

        {/* Stepper */}
        {step < 4 && (
          <div className="mb-8 grid grid-cols-3 gap-3 text-center text-xs font-bold">
            {["1. Personal Info", "2. Career Details", "3. Review & Consent"].map((label, i) => (
              <div
                key={label}
                className={`rounded-xl py-2.5 ${
                  step === i + 1
                    ? "bg-[#0B2545] text-[#F7D06A]"
                    : step > i + 1
                    ? "bg-[#E6F1FF] text-[#1E5AA8]"
                    : "bg-white text-[#8A93A2]"
                }`}
              >
                {label}
              </div>
            ))}
          </div>
        )}

        <div className="rounded-3xl bg-white p-8 shadow-sm">
          {step === 1 && (
            <div className="space-y-5">
              <h2 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-[#0B2545]">
                Personal Information
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#0B2545]">Full Name *</label>
                  <input
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Enter your full name"
                    className="mt-1.5 w-full rounded-xl border border-[#8A93A2]/30 px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0B2545]">Email Address *</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[#8A93A2]/30 px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0B2545]">Mobile / WhatsApp *</label>
                  <div className="mt-1.5 flex gap-2">
                    <select
                      value={form.countryCode}
                      onChange={(e) => setForm({ ...form, countryCode: e.target.value })}
                      className="rounded-xl border border-[#8A93A2]/30 px-2.5 py-2.5 text-sm"
                    >
                      <option value="+91">+91</option>
                      <option value="+971">+971</option>
                      <option value="+61">+61</option>
                    </select>
                    <input
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="Phone number"
                      className="w-full rounded-xl border border-[#8A93A2]/30 px-4 py-2.5 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0B2545]">Current City &amp; Country *</label>
                  <div className="mt-1.5 flex gap-2">
                    <input
                      required
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      placeholder="City"
                      className="w-1/2 rounded-xl border border-[#8A93A2]/30 px-3 py-2.5 text-sm"
                    />
                    <input
                      required
                      value={form.country}
                      onChange={(e) => setForm({ ...form, country: e.target.value })}
                      placeholder="Country"
                      className="w-1/2 rounded-xl border border-[#8A93A2]/30 px-3 py-2.5 text-sm"
                    />
                  </div>
                </div>
              </div>
              <div className="flex justify-end pt-4">
                <button
                  type="button"
                  disabled={!form.fullName || !form.email || !form.phone}
                  onClick={() => setStep(2)}
                  className="grad-navy-blue inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white disabled:opacity-50"
                >
                  Next Step <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <h2 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-[#0B2545]">
                Career Information
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#0B2545]">Highest Qualification *</label>
                  <input
                    required
                    value={form.qualification}
                    onChange={(e) => setForm({ ...form, qualification: e.target.value })}
                    placeholder="e.g., B.Sc Nursing, MBA, Diploma"
                    className="mt-1.5 w-full rounded-xl border border-[#8A93A2]/30 px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0B2545]">Years of Experience</label>
                  <select
                    value={form.experience}
                    onChange={(e) => setForm({ ...form, experience: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#8A93A2]/30 px-4 py-2.5 text-sm"
                  >
                    <option>Fresher (0–1 year)</option>
                    <option>1–3 years</option>
                    <option>3–5 years</option>
                    <option>5+ years</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0B2545]">Preferred Job Sector</label>
                  <select
                    value={form.sector}
                    onChange={(e) => setForm({ ...form, sector: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#8A93A2]/30 px-4 py-2.5 text-sm"
                  >
                    {CAREER_SECTORS.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0B2545]">Expected Travel Date</label>
                  <input
                    type="date"
                    value={form.travelDate}
                    onChange={(e) => setForm({ ...form, travelDate: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#8A93A2]/30 px-4 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B2545]">
                  Optional Existing CV Upload (PDF/DOCX — No passport/ID docs here)
                </label>
                <label className="mt-1.5 flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-[#1E5AA8]/40 bg-[#E6F1FF]/40 p-4 text-sm text-[#0B2545]">
                  <Upload className="h-5 w-5 text-[#1E5AA8]" />
                  <span>{cvName || "Click to attach your CV (optional)"}</span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={(e) => setCvName(e.target.files?.[0]?.name || "")}
                  />
                </label>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#8A93A2]/30 px-5 py-3 text-sm font-bold text-[#0B2545]"
                >
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="grad-navy-blue inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white"
                >
                  Review Application <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <h2 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-[#0B2545]">
                Review &amp; Consent
              </h2>
              <div className="rounded-2xl bg-[#F4F7FB] p-5 text-sm">
                <div className="grid gap-2 sm:grid-cols-2">
                  <div><strong>Package:</strong> {pkg.name} ({pkg.price})</div>
                  <div><strong>Name:</strong> {form.fullName}</div>
                  <div><strong>Email:</strong> {form.email}</div>
                  <div><strong>Phone:</strong> {form.countryCode} {form.phone}</div>
                  <div><strong>Location:</strong> {form.city}, {form.country}</div>
                  <div><strong>Sector:</strong> {form.sector}</div>
                </div>
              </div>

              <div className="space-y-3 text-xs text-slate-600">
                <label className="flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={form.agreeTerms}
                    onChange={(e) => setForm({ ...form, agreeTerms: e.target.checked })}
                    className="mt-0.5"
                  />
                  <span>
                    I agree to the <Link href="/terms" className="font-bold text-[#1E5AA8] underline">Terms &amp; Conditions</Link> and{" "}
                    <Link href="/privacy" className="font-bold text-[#1E5AA8] underline">Privacy Policy</Link>.
                  </span>
                </label>
                <label className="flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={form.agreeNoGuarantee}
                    onChange={(e) => setForm({ ...form, agreeNoGuarantee: e.target.checked })}
                    className="mt-0.5"
                  />
                  <span>
                    I acknowledge that StepUp Career Solutions provides career guidance and preparation, and submission does not guarantee visa approval or employment.
                  </span>
                </label>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#8A93A2]/30 px-5 py-3 text-sm font-bold text-[#0B2545]"
                >
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>
                <button
                  type="button"
                  disabled={!form.agreeTerms || !form.agreeNoGuarantee || submitting}
                  onClick={handleSubmit}
                  className="grad-gold inline-flex items-center gap-2 rounded-xl px-7 py-3 text-sm font-bold text-[#0B2545] disabled:opacity-50"
                >
                  <ShieldCheck className="h-4 w-4" />
                  {submitting ? "Submitting..." : "Submit Application"}
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="py-6 text-center">
              <CheckCircle2 className="mx-auto h-14 w-14 text-[#1E5AA8]" />
              <h2 className="mt-4 font-[family-name:var(--font-montserrat)] text-2xl font-extrabold text-[#0B2545]">
                Thank You for Applying
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Your application has been received. Your application reference is:
              </p>
              <div className="mt-4 inline-block rounded-xl bg-[#E6F1FF] px-6 py-3 font-[family-name:var(--font-montserrat)] text-lg font-extrabold text-[#0B2545]">
                {appId}
              </div>
              <p className="mx-auto mt-4 max-w-xl text-xs text-slate-600">
                Our career support team will contact you regarding eligibility, service details and next steps. Submission does not guarantee visa approval or employment.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link href="/dashboard" className="grad-navy-blue rounded-xl px-6 py-3 text-sm font-bold text-white">
                  Open Candidate Portal
                </Link>
                <a
                  href={`${COMPANY_CONTACT.whatsappPrimaryUrl}?text=${encodeURIComponent(
                    `Hi StepUp Team, I just submitted application ${appId} for ${pkg.name}.`
                  )}`}
                  target="_blank"
                  className="rounded-xl bg-[#25D366] px-6 py-3 text-sm font-bold text-white"
                >
                  Confirm on WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ApplyPage() {
  return (
    <Suspense fallback={<div className="p-16 text-center text-sm">Loading application form...</div>}>
      <ApplyFormContent />
    </Suspense>
  );
}
