"use client";

import { useState } from "react";
import Link from "next/link";
import { megaNav, siteConfig } from "@/lib/data";
import WhatsAppIcon from "./WhatsAppIcon";

export default function MobileDrawer() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const toggleExpanded = (label: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(label)) {
        next.delete(label);
      } else {
        next.add(label);
      }
      return next;
    });
  };

  const closeDrawer = () => setOpen(false);

  return (
    <>
      <button
        className="block text-xl min-[961px]:hidden"
        aria-label="Open menu"
        onClick={() => setOpen(true)}
      >
        ☰
      </button>

      {/* overlay */}
      <div
        className={`fixed inset-0 z-[290] bg-ink/40 transition-opacity ${
          open ? "block" : "hidden"
        }`}
        onClick={closeDrawer}
      />

      {/* drawer */}
      <aside
        className={`fixed left-0 top-0 z-[300] flex h-full w-[280px] max-w-[82vw] flex-col overflow-y-auto bg-white p-[22px_20px] shadow-drawer transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-[22px] flex items-center justify-between">
          <div className="flex items-center gap-0.5 font-display text-[23px] font-bold">
            Kath<span className="text-primary">ghor</span>
          </div>
          <button
            className="text-[22px] text-ink-soft"
            aria-label="Close menu"
            onClick={closeDrawer}
          >
            ✕
          </button>
        </div>

        <nav className="flex flex-col">
          {megaNav.map((item) => {
            if (!item.columns) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeDrawer}
                  className="border-b border-line py-[13px] px-[10px] text-[15px] font-semibold text-ink"
                >
                  {item.label}
                </Link>
              );
            }

            const isExpanded = expanded.has(item.label);

            return (
              <div key={item.label} className="border-b border-line">
                <button
                  onClick={() => toggleExpanded(item.label)}
                  aria-expanded={isExpanded}
                  className="flex w-full items-center justify-between py-[13px] px-[10px] text-[15px] font-semibold text-ink"
                >
                  {item.label}
                  <span
                    className={`text-[10px] text-ink-soft transition-transform duration-200 ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                  >
                    ▾
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="flex flex-col gap-3 px-[10px] pb-3.5">
                      {item.columns.map((col) => (
                        <div key={col.heading}>
                          <h4 className="mb-1.5 text-[11px] uppercase tracking-wide text-primary-deep">
                            {col.heading}
                          </h4>
                          <div className="flex flex-col">
                            {col.links.map((link) => (
                              <Link
                                key={link.label}
                                href={link.href}
                                onClick={closeDrawer}
                                className="py-1.5 text-[13.5px] text-ink-soft"
                              >
                                {link.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          <a
            href="#contact"
            onClick={closeDrawer}
            className="border-b border-line py-[13px] px-[10px] text-[15px] font-semibold text-ink"
          >
            Contact Us
          </a>
        </nav>
<a
        
          href={siteConfig.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 flex items-center justify-center gap-[9px] rounded-drawer bg-whatsapp py-[13px] text-sm font-bold text-white"
        >
          <WhatsAppIcon />
          Message on WhatsApp
        </a>
      </aside>
    </>
  );
}