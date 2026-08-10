"use client";

import { siteConfig } from "@/lib/data";
import WhatsAppIcon from "./WhatsAppIcon";
import Reveal from "./Reveal";
import { Sparkles } from "lucide-react";

export default function WhatsAppBanner() {
  return (
    <section className="py-12 sm:py-16 overflow-hidden">
      <div className="wrap max-w-site mx-auto px-4 sm:px-6">
        <Reveal className="relative rounded-card border border-line bg-bg p-6 sm:p-10 shadow-card overflow-hidden">
          
          {/* Subtle Background Accent Orbs */}
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-whatsapp/15 blur-3xl pointer-events-none" />
          <div className="absolute -left-16 -bottom-16 h-56 w-56 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            
            {/* Left Content */}
            <div className="max-w-xl">
              {/* Trust Badge */}
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-pill bg-white border border-line px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary shadow-sm">
                <Sparkles className="h-3 w-3 text-primary" />
                <span>Instant Woodcraft Support</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink mb-2">
                Have questions before ordering?
              </h3>
              
              <p className="text-xs sm:text-sm text-ink-soft leading-relaxed font-medium">
                Message us directly — real human answers, custom quote support, usually within minutes.
              </p>
            </div>

            {/* Right Action Button */}
            <div className="shrink-0">
              <a 
                href={siteConfig.whatsapp} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center justify-center gap-2.5 rounded-pill bg-whatsapp hover:bg-whatsapp-deep text-white font-bold text-xs sm:text-sm px-7 py-3.5 shadow-wa transition-all duration-300 hover:scale-[1.02] active:scale-95 group"
              >
                <WhatsAppIcon className="h-4 w-4 fill-current transition-transform duration-300 group-hover:rotate-12" />
                <span>Chat Now on WhatsApp</span>
              </a>
            </div>

          </div>
        </Reveal>
      </div>
    </section>
  );
}