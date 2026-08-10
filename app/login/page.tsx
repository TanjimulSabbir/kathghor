"use client";

import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/data";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  CheckCircle2, 
  MessageCircle,
  ShieldCheck 
} from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate backend auth latency
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <div className="bg-bg min-h-[80vh] flex items-center justify-center px-4 py-12 sm:py-16">
      <div className="w-full max-w-[420px]">
        
        {/* Main Form Card */}
        <div className="bg-white rounded-card border border-line p-6 sm:p-8 shadow-panel relative overflow-hidden animate-reveal">
          
          {/* Brand Header */}
          <div className="text-center mb-6">
            <Link href="/" className="inline-block font-display text-2xl font-bold tracking-tight text-ink mb-1">
              Kath<span className="text-primary">ghor</span>
            </Link>
            <p className="text-xs sm:text-sm text-ink-soft">
              Sign in to manage orders & custom furniture quotes
            </p>
          </div>

          {submitted ? (
            /* SUCCESS STATE */
            <div className="text-center py-4 space-y-4 animate-reveal">
              <div className="w-12 h-12 rounded-full bg-sage/15 text-sage flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display font-bold text-ink text-lg mb-1">
                  Check Your Inbox
                </h3>
                <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
                  We've sent a magic login link to <b className="text-ink">{email}</b>. Please check your email to complete sign-in.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 w-full bg-bg hover:bg-line/50 text-ink text-xs font-semibold py-2.5 rounded-pill border border-line transition-colors"
                >
                  <span>Return to Store</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ) : (
            /* FORM STATE */
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Field */}
              <div>
                <label 
                  htmlFor="email" 
                  className="block text-xs font-bold uppercase tracking-wider text-ink-soft mb-1.5"
                >
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <Mail className="w-4 h-4 text-ink-soft absolute left-3.5 pointer-events-none" />
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-bg border border-line rounded-pill pl-10 pr-4 py-2.5 text-xs sm:text-sm text-ink outline-none transition-all focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 placeholder:text-ink-soft/70"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label 
                    htmlFor="password" 
                    className="block text-xs font-bold uppercase tracking-wider text-ink-soft"
                  >
                    Password
                  </label>
                  <a href="#forgot" className="text-[11px] font-semibold text-primary hover:underline">
                    Forgot?
                  </a>
                </div>
                <div className="relative flex items-center">
                  <Lock className="w-4 h-4 text-ink-soft absolute left-3.5 pointer-events-none" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-bg border border-line rounded-pill pl-10 pr-10 py-2.5 text-xs sm:text-sm text-ink outline-none transition-all focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 placeholder:text-ink-soft/70"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 text-ink-soft hover:text-ink transition-colors"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primary-deep text-white font-semibold text-xs sm:text-sm py-3 rounded-pill shadow-card transition-all duration-200 flex items-center justify-center gap-2 mt-2 disabled:opacity-70"
              >
                <span>{isSubmitting ? "Signing In..." : "Sign In"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* Divider */}
          <div className="my-6 flex items-center gap-3 text-[11px] uppercase tracking-wider text-ink-soft font-semibold">
            <span className="h-px flex-1 bg-line" />
            <span>Fast Sign-in</span>
            <span className="h-px flex-1 bg-line" />
          </div>

          {/* WhatsApp Direct Action Button */}
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-2.5 w-full bg-whatsapp/10 hover:bg-whatsapp border border-whatsapp/30 py-2.5 px-4 rounded-pill text-xs sm:text-sm font-semibold text-whatsapp-deep hover:text-white transition-all duration-200 shadow-sm"
          >
            <WhatsAppIcon className="w-4 h-4 fill-current transition-transform duration-200 group-hover:scale-110" />
            <span>Order & Sign In via WhatsApp</span>
          </a>

          {/* Trust Banner */}
          <div className="mt-6 pt-4 border-t border-line flex items-center justify-center gap-2 text-[11px] text-ink-soft">
            <ShieldCheck className="w-3.5 h-3.5 text-sage shrink-0" />
            <span>Secure & Direct Handcrafted Support</span>
          </div>

        </div>

        {/* Footer Link */}
        <p className="mt-6 text-center text-xs text-ink-soft">
          Need a custom order or account setup?{" "}
          <a 
            href={siteConfig.whatsapp} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="font-semibold text-ink underline hover:text-primary transition-colors"
          >
            Chat with us on WhatsApp
          </a>
        </p>

      </div>
    </div>
  );
}