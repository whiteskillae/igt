"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FileText,
  Globe,
  Calendar,
  Home,
  CreditCard,
  LifeBuoy,
  CheckCircle2,
  Clock,
  Bell,
} from "lucide-react";

interface Milestone {
  title: string;
  status: "Completed" | "In Progress" | "Pending";
}

const INITIAL_MILESTONES: Milestone[] = [
  { title: "Application received", status: "Completed" },
  { title: "Career consultation", status: "Completed" },
  { title: "Document verification", status: "Completed" },
  { title: "CV & portfolio preparation", status: "In Progress" },
  { title: "Visa processing", status: "Pending" },
  { title: "Travel & accommodation", status: "Pending" },
  { title: "Mock interview training", status: "Pending" },
  { title: "Career support", status: "Pending" },
];

export default function DashboardPage() {
  const [milestones] = useState<Milestone[]>(INITIAL_MILESTONES);
  const completedCount = milestones.filter((m) => m.status === "Completed").length;
  const progressPct = Math.round((completedCount / milestones.length) * 100);

  return (
    <div className="bg-[#F4F7FB] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Candidate Summary Header */}
        <div className="grad-navy-blue rounded-3xl p-8 text-white shadow-lg">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <span className="rounded-full bg-[#F7D06A] px-3 py-1 text-xs font-bold text-[#0B2545]">
                Candidate Portal
              </span>
              <h1 className="mt-3 font-[family-name:var(--font-montserrat)] text-2xl font-extrabold text-white sm:text-3xl">
                Welcome, Candidate
              </h1>
              <p className="mt-1 text-sm text-[#E6F1FF]/85">
                Ref: <strong>STEPUP-2026-1042</strong> · Affordable Package (₹1,30,000) · Coordinator: Priya Nair
              </p>
            </div>
            <div className="min-w-[220px] rounded-2xl bg-white/10 p-4">
              <div className="flex justify-between text-xs font-bold">
                <span>Onboarding Progress</span>
                <span className="text-[#F7D06A]">{progressPct}%</span>
              </div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-[#F7D06A] transition-all"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="mt-1.5 text-[11px] text-[#E6F1FF]/80">
                {completedCount} of {milestones.length} milestones completed
              </div>
            </div>
          </div>
        </div>

        {/* Milestones */}
        <div className="mt-8 rounded-3xl bg-white p-8 shadow-sm">
          <h2 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-[#0B2545]">
            Service Progress Tracker
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {milestones.map((m) => (
              <div key={m.title} className="rounded-2xl border border-[#8A93A2]/20 bg-[#F4F7FB] p-4">
                <div className="flex items-center justify-between">
                  {m.status === "Completed" ? (
                    <CheckCircle2 className="h-5 w-5 text-[#1E5AA8]" />
                  ) : (
                    <Clock className="h-5 w-5 text-[#C99700]" />
                  )}
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      m.status === "Completed"
                        ? "bg-[#E6F1FF] text-[#1E5AA8]"
                        : m.status === "In Progress"
                        ? "bg-[#F7D06A]/40 text-[#0B2545]"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {m.status}
                  </span>
                </div>
                <div className="mt-3 text-sm font-bold text-[#0B2545]">{m.title}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Portal Modules */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: FileText, title: "My CV", desc: "Download approved ATS CV & request revisions.", href: "/portfolio" },
            { icon: Globe, title: "My Portfolio", desc: "Preview, share link, or unpublish your web portfolio.", href: "/portfolio" },
            { icon: Calendar, title: "Interviews", desc: "View confirmed interview schedules & feedback.", href: "/packages/affordable" },
            { icon: Home, title: "My Stay", desc: "Confirmed accommodation address & check-in dates.", href: "/contact" },
            { icon: CreditCard, title: "Payments", desc: "Invoices, receipts & agreed payment schedule.", href: "/terms" },
            { icon: LifeBuoy, title: "Support", desc: "Create tickets & message your coordinator.", href: "/contact" },
          ].map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.title}
                href={mod.href}
                className="rounded-2xl border border-[#8A93A2]/20 bg-white p-6 shadow-sm transition hover:border-[#1E5AA8]"
              >
                <Icon className="h-7 w-7 text-[#1E5AA8]" />
                <h3 className="mt-4 font-[family-name:var(--font-montserrat)] text-lg font-bold text-[#0B2545]">
                  {mod.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600">{mod.desc}</p>
              </Link>
            );
          })}
        </div>

        {/* Notifications */}
        <div className="mt-8 flex items-center gap-3 rounded-2xl bg-[#E6F1FF] p-5 text-sm text-[#0B2545]">
          <Bell className="h-5 w-5 shrink-0 text-[#1E5AA8]" />
          <span>
            <strong>Latest Update:</strong> Document verification completed. Your ATS CV draft is currently in review.
          </span>
        </div>
      </div>
    </div>
  );
}
