"use client";

import { faqs } from "@/lib/data";
import { useState } from "react";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [showAll, setShowAll] = useState(false);

  const visibleFaqs = showAll ? faqs : faqs.slice(0, 5);

  return (
    <section>
      <div className="wrap">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-ink">
            Common Questions
          </h2>

          <p className="mt-2 text-sm text-ink-soft">
            Can't find your answer here? Ask us directly on WhatsApp.
          </p>
        </div>

        <div className="divide-y divide-line rounded-2xl border border-line bg-white">
          {visibleFaqs.map((faq, i) => {
            const isOpen = openIndex === i;

            return (
              <div key={faq.q}>
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-[15px] font-semibold text-ink">
                    {faq.q}
                  </span>

                  <span
                    className={`shrink-0 text-sm text-ink-soft transition-transform duration-200 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr]"
                      : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-4 text-sm leading-relaxed text-ink-soft">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {faqs.length > 5 && (
          <div className="my-5 flex justify-center">
            <button
              onClick={() => {
                setShowAll((prev) => !prev);
                setOpenIndex(null);
              }}
              className="rounded-lg border border-line px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-black hover:text-white"
            >
              {showAll ? "Show less" : `Show more`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}