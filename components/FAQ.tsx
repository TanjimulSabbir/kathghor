"use client";

import { useState } from "react";
import { faqs } from "@/lib/data";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [showAll, setShowAll] = useState(false);

  const visibleFaqs = showAll ? faqs : faqs.slice(0, 5);

  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-site mx-auto px-4 sm:px-6">
        
        {/* Header Section */}
        <div className="mb-8 text-center max-w-lg mx-auto">
          <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-pill bg-primary/10 border border-primary/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
            <HelpCircle className="h-3.5 w-3.5 text-primary" />
            <span>Got Questions?</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-ink-soft leading-relaxed">
            Can't find your answer here? Feel free to reach out to us directly on WhatsApp.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="max-w-3xl mx-auto divide-y divide-line rounded-2xl border border-line bg-white shadow-card overflow-hidden">
          {visibleFaqs.map((faq, i) => {
            const isOpen = openIndex === i;

            return (
              <div key={faq.q} className="transition-colors duration-200">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-3 text-left group transition-colors hover:bg-bg/40"
                >
                  <span className={`text-sm sm:text-[15px] font-semibold transition-colors duration-200 ${
                    isOpen ? "text-primary" : "text-ink group-hover:text-primary"
                  }`}>
                    {faq.q}
                  </span>

                  {/* Modern Chevron Indicator */}
                  <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen 
                      ? "rotate-180 bg-primary/10 border-primary/30 text-primary" 
                      : "border-line bg-bg text-ink-soft group-hover:border-ink/30 group-hover:text-ink"
                  }`}>
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                {/* Animated Body */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm leading-relaxed text-ink-soft border-t border-line/30">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Show More / Show Less Button */}
        {faqs.length > 5 && (
          <div className="mt-6 flex justify-center">
            <button
              onClick={() => {
                setShowAll((prev) => !prev);
                setOpenIndex(null);
              }}
              className="inline-flex items-center gap-2 rounded-pill border border-line bg-white px-5 py-2.5 text-xs font-semibold text-ink shadow-sm transition-all duration-200 hover:bg-ink hover:text-white hover:border-ink active:scale-95"
            >
              <span>{showAll ? "Show Less" : `Show All ${faqs.length} Questions`}</span>
              <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${showAll ? "rotate-180" : ""}`} />
            </button>
          </div>
        )}

      </div>
    </section>
  );
}