"use client";

import { useState } from "react";
import { COMPANY_CONTACT } from "@/data/career-data";
import { MapPin, MessageCircle, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    fd.set("access_key", COMPANY_CONTACT.web3formsKey);
    fd.set("from_name", "StepUp Career Solutions Contact");
    try {
      await fetch("https://api.web3forms.com/submit", { method: "POST", body: fd });
    } catch {
      // show confirmation
    } finally {
      setLoading(false);
      setSent(true);
    }
  };

  return (
    <div className="bg-[#F4F7FB] py-16">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
        <div className="grad-navy-blue rounded-3xl p-8 text-white lg:col-span-2">
          <span className="inline-block rounded-full bg-[#F7D06A] px-3 py-1 text-xs font-bold uppercase text-[#0B2545]">
            Get in Touch
          </span>
          <h1 className="mt-4 font-[family-name:var(--font-montserrat)] text-2xl font-extrabold text-white">
            {COMPANY_CONTACT.brand}
          </h1>
          <p className="mt-2 text-xs text-[#E6F1FF]/80">{COMPANY_CONTACT.tagline}</p>

          <div className="mt-8 space-y-5 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#F7D06A]" />
              <span>{COMPANY_CONTACT.address}</span>
            </div>
            <div className="flex items-start gap-3">
              <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#F7D06A]" />
              <div>
                <a href={COMPANY_CONTACT.whatsappPrimaryUrl} target="_blank" className="font-bold text-[#F7D06A] hover:underline">
                  {COMPANY_CONTACT.whatsappPrimary}
                </a>
                <div className="text-xs text-[#E6F1FF]/70">WhatsApp Available 24/7</div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-8 shadow-sm lg:col-span-3">
          {sent ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#1E5AA8]" />
              <h2 className="mt-4 font-[family-name:var(--font-montserrat)] text-xl font-bold text-[#0B2545]">
                Inquiry Received
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Thank you! Our team will respond shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-[family-name:var(--font-montserrat)] text-2xl font-extrabold text-[#0B2545]">
                Send Us a Message
              </h2>
              <div>
                <label className="block text-xs font-bold text-[#0B2545]">Full Name *</label>
                <input name="name" required placeholder="Your full name" className="mt-1.5 w-full rounded-xl border border-[#8A93A2]/30 px-4 py-2.5 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0B2545]">Email *</label>
                <input name="email" type="email" required placeholder="you@example.com" className="mt-1.5 w-full rounded-xl border border-[#8A93A2]/30 px-4 py-2.5 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0B2545]">Phone / WhatsApp *</label>
                <input name="phone" required placeholder="+971 / +91 ..." className="mt-1.5 w-full rounded-xl border border-[#8A93A2]/30 px-4 py-2.5 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0B2545]">Message</label>
                <textarea name="message" rows={3} placeholder="Tell us about your target package or job role..." className="mt-1.5 w-full rounded-xl border border-[#8A93A2]/30 px-4 py-2.5 text-sm" />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="grad-navy-blue w-full rounded-xl py-3 text-sm font-bold text-white"
              >
                {loading ? "Sending..." : "Send Inquiry"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
