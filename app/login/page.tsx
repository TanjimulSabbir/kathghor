"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/data";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Wire this up to real auth when the backend is ready.
    setSubmitted(true);
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-bg px-4 py-14">
      <div className="w-full max-w-[400px] rounded-card border border-line bg-white p-8 shadow-card">
        <div className="mb-1 flex items-center gap-0.5 font-display text-[22px] font-bold">
          Kath<span className="text-primary">ghor</span>
        </div>
        <p className="mb-6 text-sm text-ink-soft">Sign in to your account</p>

        {submitted ? (
          <div className="rounded-lg bg-bg p-4 text-sm text-ink">
            If an account exists for <b>{email}</b>, we&apos;ve sent a sign-in link. Meanwhile, feel
            free to browse — or message us on WhatsApp with any questions.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label htmlFor="email" className="mb-1.5 block text-[13px] font-semibold text-ink">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-line bg-bg px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-ink-soft focus:border-primary"
              />
            </div>
            <div>
              <label htmlFor="password" className="mb-1.5 block text-[13px] font-semibold text-ink">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-line bg-bg px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-ink-soft focus:border-primary"
              />
            </div>
            <button type="submit" className="btn-primary mt-1 w-full text-center">
              Sign In
            </button>
          </form>
        )}

        <div className="my-5 flex items-center gap-3 text-[11px] uppercase tracking-wide text-ink-soft">
          <span className="h-px flex-1 bg-line" />
          or
          <span className="h-px flex-1 bg-line" />
        </div>

        <a
          href={siteConfig.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-lg border border-line py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-bg"
        >
          <WhatsAppIcon className="h-4 w-4 text-whatsapp" />
          Continue with WhatsApp
        </a>

        <p className="mt-6 text-center text-[13px] text-ink-soft">
          New here? Message us on WhatsApp and we&apos;ll set up your account.
        </p>
      </div>
    </div>
  );
}
