"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { megaNav, siteConfig } from "@/lib/data";
import WhatsAppIcon from "./WhatsAppIcon";
import { Menu, X, ChevronDown, Sparkles } from "lucide-react";

export default function MobileDrawer() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  // Prevent background scrolling when drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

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
      {/* Trigger Button */}
      <button
        className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-bg text-ink transition-colors hover:bg-white min-[961px]:hidden active:scale-95"
        aria-label="Open menu"
        onClick={() => setOpen(true)}
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Backdrop Overlay with High Z-Index & Glassmorphism */}
      <div
        className={`fixed inset-0 z-[998] bg-ink/50 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeDrawer}
      />

      {/* Drawer Container (Highest Z-Index) */}
      <aside
        className={`fixed left-0 top-0 z-[999] flex h-screen w-[310px] max-w-[85vw] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Sticky Header */}
        <div className="flex items-center justify-between border-b border-line px-5 py-4 shrink-0 bg-white">
          <Link 
            href="/" 
            onClick={closeDrawer}
            className="flex items-center gap-0.5 font-display text-xl font-bold tracking-tight text-ink"
          >
            Kath<span className="text-primary">ghor</span>
          </Link>
          <button
            className="flex h-8 w-8 items-center justify-center rounded-full bg-bg text-ink-soft hover:bg-line/50 hover:text-ink transition-colors"
            aria-label="Close menu"
            onClick={closeDrawer}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Navigation Body */}
        <div className="flex-1 overflow-y-auto px-4 py-3">
          <nav className="flex flex-col gap-1">
            {megaNav.map((item) => {
              if (!item.columns) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeDrawer}
                    className="flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-bg hover:text-primary"
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              }

              const isExpanded = expanded.has(item.label);

              return (
                <div key={item.label} className="rounded-xl transition-colors">
                  <button
                    onClick={() => toggleExpanded(item.label)}
                    aria-expanded={isExpanded}
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-sm font-semibold transition-colors ${
                      isExpanded ? "bg-bg text-primary" : "text-ink hover:bg-bg"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-ink-soft transition-transform duration-200 ${
                        isExpanded ? "rotate-180 text-primary" : ""
                      }`}
                    />
                  </button>

                  {/* Accordion Sub-items */}
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isExpanded
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="my-1.5 ml-2 border-l-2 border-primary/20 pl-3 flex flex-col gap-4 py-2">
                        {item.columns.map((col) => (
                          <div key={col.heading}>
                            <h4 className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                              {col.heading}
                            </h4>
                            <div className="flex flex-col gap-1">
                              {col.links.map((link) => (
                                <Link
                                  key={link.label}
                                  href={link.href}
                                  onClick={closeDrawer}
                                  className="py-1 text-xs font-medium text-ink-soft hover:text-ink transition-colors"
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

            <Link
              href="#contact"
              onClick={closeDrawer}
              className="flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-semibold text-ink hover:bg-bg transition-colors"
            >
              <span>Contact Us</span>
            </Link>
          </nav>
        </div>

        {/* Sticky Footer CTAs */}
        <div className="border-t border-line p-4 bg-bg/50 shrink-0 space-y-2.5">
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-pill bg-whatsapp hover:bg-whatsapp-deep py-3 text-xs font-bold text-white shadow-wa transition-all duration-200 active:scale-[0.98]"
          >
            <WhatsAppIcon className="h-4 w-4 fill-current shrink-0" />
            <span>Message on WhatsApp</span>
          </a>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-ink-soft pt-1">
            <Sparkles className="h-3 w-3 text-amber-500 shrink-0" />
            <span>Solid wood furniture, Dhaka</span>
          </div>
        </div>
      </aside>
    </>
  );
}