"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [refId, setRefId] = useState("");
  const [email, setEmail] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  return (
    <div className="bg-[#F4F7FB] py-20">
      <div className="mx-auto max-w-md px-4">
        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <h1 className="font-[family-name:var(--font-montserrat)] text-2xl font-extrabold text-[#0B2545]">
            Candidate Portal Login
          </h1>
          <p className="mt-2 text-xs text-slate-600">
            Access your service tracker, CV, portfolio, and interview updates.
          </p>
          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#0B2545]">Application Reference ID</label>
              <input
                required
                value={refId}
                onChange={(e) => setRefId(e.target.value)}
                placeholder="STEPUP-2026-1042"
                className="mt-1.5 w-full rounded-xl border border-[#8A93A2]/30 px-4 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2545]">Registered Email</label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-xl border border-[#8A93A2]/30 px-4 py-2.5 text-sm"
              />
            </div>
            <button type="submit" className="grad-navy-blue w-full rounded-xl py-3 text-sm font-bold text-white">
              Sign In to Portal
            </button>
          </form>
          <p className="mt-4 text-center text-xs text-slate-600">
            Haven&apos;t applied yet?{" "}
            <Link href="/apply" className="font-bold text-[#1E5AA8] underline">
              Start Application
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
