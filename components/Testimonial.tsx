"use client";

import { Star, Quote, CheckCircle2, HeartHandshake, Sparkles } from "lucide-react";

const testimonials = [
  {
    name: "ফারহানা আর.",
    location: "গুলশান, ঢাকা",
    quote:
      "হোয়াটসঅ্যাপে নক দেওয়ার পর সারিনা ডাইনিং সেটটি অর্ডার করেছিলাম। কোনো পেমেন্ট নেওয়ার আগেই তারা আমাকে বাড়তি কিছু ছবি পাঠিয়েছিল। সময়মতো ডেলিভারি পেয়েছি এবং টেবিলটি বাস্তবে দেখতে আরও সুন্দর!",
    rating: 5,
    verified: true,
    initials: "ফা",
    tag: "ডাইনিং সেট",
  },
  {
    name: "ইমরান কে.",
    location: "উত্তরা, ঢাকা",
    quote:
      "আমার ফ্ল্যাটের একটু চিপা কোণার জন্য একটা কাস্টম ওয়ারড্রোব বানিয়ে নিয়েছিলাম। রেডিমেড ফার্নিচারের চেয়ে একটু বেশি সময় লেগেছে, কিন্তু এটা একদম নিখুঁতভাবে ফিট হয়েছে — অপেক্ষার পুরো লাভ হয়েছে।",
    rating: 5,
    verified: true,
    initials: "ইম",
    tag: "কাস্টম ফার্নিচার",
  },
  {
    name: "নুসরাত জে.",
    location: "ধানমন্ডি, ঢাকা",
    quote:
      "খাঁটি শক্ত কাঠ, একদম মজবুত। লাউঞ্জ চেয়ারটি পুরোপুরি সেট করা অবস্থাতেই ডেলিভারি দেওয়া হয়েছে, যা আমি আশা করিনি। দারুণ সার্ভিস!",
    rating: 4,
    verified: true,
    initials: "নু",
    tag: "লাউঞ্জ চেয়ার",
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden border-t border-line bg-gradient-to-b from-bg via-white/50 to-bg py-16 lg:py-20">
      
      {/* Decorative Subtle Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />

      <div className="wrap relative z-10 max-w-site mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="mb-12 text-center max-w-xl mx-auto">
          <div className="mb-3 inline-flex items-center gap-2 rounded-pill bg-primary/10 border border-primary/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
            <HeartHandshake className="h-3.5 w-3.5 text-primary" />
            <span>Trusted Across Dhaka</span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-ink">
            What Our Customers Say
          </h2>
          <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-ink-soft">
            Real feedback from families who have elevated their homes with our solid wood craftsmanship.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 gap-6 min-[721px]:grid-cols-3 lg:gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="group relative flex flex-col justify-between rounded-card border border-line bg-white p-6 sm:p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-panel"
            >
              {/* Top Accent Quote Icon */}
              <div className="absolute right-6 top-6 text-line/60 transition-colors group-hover:text-primary/20">
                <Quote className="h-8 w-8 rotate-180" />
              </div>

              <div>
                {/* Rating & Tag Header */}
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < t.rating
                            ? "fill-amber-400 text-amber-400"
                            : "fill-line text-line"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="rounded-pill bg-bg px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink-soft border border-line">
                    {t.tag}
                  </span>
                </div>

                {/* Quote Text */}
                <p className="mb-6 text-xs sm:text-sm leading-relaxed text-ink italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              {/* Customer Info Footer */}
              <div className="flex items-center gap-3 pt-4 border-t border-line/60">
                {/* Avatar Initial Circle */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs border border-primary/20 font-display">
                  {t.initials}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs sm:text-sm font-bold text-ink truncate">
                      {t.name}
                    </span>
                    {t.verified && (
                      <CheckCircle2 className="h-3.5 w-3.5 text-sage shrink-0" title="Verified Customer" />
                    )}
                  </div>
                  <span className="block text-[11px] text-ink-soft truncate">
                    {t.location}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Rating Banner */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-center text-xs text-ink-soft">
          <div className="flex items-center gap-1.5 font-semibold text-ink">
            <Sparkles className="h-4 w-4 text-amber-500" />
            <span>4.9 / 5.0 Rating across 500+ orders</span>
          </div>
          <span className="hidden sm:inline text-line">•</span>
          <span>100% Verified Delivery in Dhaka</span>
        </div>

      </div>
    </section>
  );
}