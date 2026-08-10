"use client";

import { useState } from "react";
import Link from "next/link";
import { mobileNavLinks, siteConfig } from "@/lib/data";
import WhatsAppIcon from "./WhatsAppIcon";

export default function MobileDrawer() {
  const [open, setOpen] = useState(false);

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
        onClick={() => setOpen(false)}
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
            onClick={() => setOpen(false)}
          >
            ✕
          </button>
        </div>

        <nav className="flex flex-col gap-0.5">
          {mobileNavLinks.map((link) =>
            link.href.startsWith("#") ? (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-[13px] px-[10px] text-[15px] font-semibold text-ink"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-[13px] px-[10px] text-[15px] font-semibold text-ink"
              >
                {link.label}
              </Link>
            )
          )}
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
