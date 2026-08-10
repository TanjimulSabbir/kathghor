"use client";

import { useState } from "react";
import { faqs, siteConfig } from "@/lib/data";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { ChevronDown, HelpCircle, MessageCircle, Sparkles } from "lucide-react";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [showAll, setShowAll] = useState(false);

  const visibleFaqs = showAll ? faqs : faqs.slice(0, 5);

  return (
    <section className="py-12 sm:py-16 bg-bg/50 border-t border-line/60">
      <div className="wrap max-w-site mx-auto px-4 sm:px-6">
        
        {/* Header Section */}
        <div className="mb-8 sm:mb-10 text-center max-w-xl mx-auto">
          <div className="mb-3 inline-flex items-center gap-2 rounded-pill bg-primary/10 border border-primary/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
            <HelpCircle className="h-3.5 w-3.5 text-primary" />
            <span>Got Questions?</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-ink-soft leading-relaxed">
            Everything you need to know about our solid wood craftsmanship, delivery across Dhaka, and custom orders.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="max-w-3xl mx-auto rounded-card border border-line bg-white shadow-panel overflow-hidden divide-y divide-line">
          {visibleFaqs.map((faq, i) => {
            const isOpen = openIndex === i;

            return (
              <div 
                key={faq.q} 
                className={`transition-colors duration-200 ${isOpen ? "bg-bg/40" : "hover:bg-bg/20"}`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-4.5 text-left group"
                >
                  <span className={`text-sm sm:text-[15px] font-semibold transition-colors duration-200 ${
                    isOpen ? "text-primary" : "text-ink group-hover:text-primary"
                  }`}>
                    {faq.q}
                  </span>

                  <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-white transition-all duration-300 ${
                    isOpen ? "rotate-180 bg-primary/10 border-primary/30 text-primary" : "text-ink-soft group-hover:border-ink/40 group-hover:text-ink"
                  }`}>
                    <ChevronDown className="h-4 w-4 transition-transform duration-200" />
                  </div>
                </button>

                {/* Animated Body */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm leading-relaxed text-ink-soft border-t border-line/40">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Show More Button */}
        {faqs.length > 5 && (
          <div className="mt-6 flex justify-center">
            <button
              onClick={() => {
                setShowAll((prev) => !prev);
                setOpenIndex(null);
              }}
              className="inline-flex items-center gap-2 rounded-pill border border-line bg-white px-6 py-2.5 text-xs font-semibold text-ink shadow-sm transition-all duration-200 hover:bg-ink hover:text-white hover:border-ink"
            >
              <span>{showAll ? "Show Fewer Questions" : `View All ${faqs.length} Questions`}</span>
              <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${showAll ? "rotate-180" : ""}`} />
            </button>
          </div>
        )}

        {/* Still Have Questions? Banner */}
        <div className="mt-10 sm:mt-12 max-w-3xl mx-auto rounded-card border border-whatsapp/30 bg-whatsapp/5 p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-whatsapp/15 text-whatsapp-deep">
              <MessageCircle className="h-5 w-5 fill-current" />
            </div>
            <div>
              <h4 className="font-display font-bold text-ink text-sm sm:text-base">
                Have a specific question or custom size request?
              </h4>
              <p className="text-xs text-ink-soft mt-0.5">
                Our team responds instantly on WhatsApp during working hours.
              </p>
            </div>
          </div>

          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 rounded-pill bg-whatsapp hover:bg-whatsapp-deep text-white font-semibold text-xs px-5 py-2.5 shadow-wa transition-all duration-200"
          >
            <WhatsAppIcon className="h-4 w-4 fill-current" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
}