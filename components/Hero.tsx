"use client";

import WhatsAppIcon from "@/components/WhatsAppIcon";
import { siteConfig } from "@/lib/data";
import {
  ArrowRight,
  Flame,
  Leaf,
  Palette,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-bg border-b border-line/60">
      <div className="mx-auto grid max-w-site grid-cols-1 items-center gap-10 px-[18px] py-10 sm:px-7 min-[821px]:grid-cols-2 min-[821px]:py-16">
        {/* LEFT COLUMN: TEXT CONTENT */}
        <div className="z-10 animate-reveal">
          <div className="mb-4 inline-flex items-center gap-2 rounded-pill bg-primary/10 border border-primary/20 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
            <Flame className="h-3.5 w-3.5 text-primary shrink-0" />
            <span>Trending Solid Wood Designs</span>
          </div>

          {/* Headline */}
          <h1 className="mb-4 font-display text-[clamp(32px,4.5vw,52px)] font-bold leading-[1.12] text-ink tracking-tight">
            Solid wood furniture, <br className="hidden sm:inline" />
            handcrafted in{" "}
            <span className="text-primary italic font-serif">Dhaka.</span>
          </h1>

          {/* Description */}
          <p className="mb-7 max-w-[460px] text-sm sm:text-base text-ink-soft leading-relaxed">
            Sofas, beds, and dining sets built to last — honest artisan pricing,
            free delivery across Dhaka, and a 3-year warranty on every frame.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-9">
            {/* Primary CTA */}
            <a
              href="#products"
              className="group inline-flex items-center gap-2.5 bg-primary hover:bg-primary-deep text-white font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-pill shadow-card transition-all duration-200"
            >
              <span>Browse Furniture</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            {/* Secondary WhatsApp Action */}
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-bg border border-line text-ink font-semibold text-xs sm:text-sm px-4 sm:px-5 py-3.5 rounded-pill shadow-sm transition-all duration-200 whitespace-nowrap"
            >
              <Palette className="h-4 w-4 text-primary shrink-0" />
              <span>Customization</span>
            </a>
          </div>

          {/* Trust Value Props */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-6 border-t border-line/80 text-xs text-ink-soft">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
              <span className="font-medium">3 Years of Warranty</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-sage shrink-0" />
              <span className="font-medium">Free Dhaka Shipping</span>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <Leaf className="h-4 w-4 text-green-600 shrink-0" />
              <span className="font-medium">100% Solid Wood</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: HERO IMAGE WITH FLOATING BADGES */}
        <div className="relative">
          <div className="relative aspect-[5/4] sm:aspect-[4/3] overflow-hidden rounded-card border border-line shadow-panel">
            <Image
              src="https://images.unsplash.com/photo-1755288556391-c4911fa13627?auto=format&fit=crop&w=900&q=80"
              alt="Handcrafted solid wood living room furniture"
              width={900}
              height={720}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              priority
            />
          </div>

          {/* Floating Badge 1: Customer Review */}
          <div className="absolute -bottom-5 -left-3 sm:-left-6 rounded-card border border-line bg-white/95 p-3.5 shadow-card backdrop-blur-md flex items-center gap-3 animate-reveal">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-50 text-amber-500 font-bold text-xs shrink-0">
              <Star className="h-5 w-5 fill-current" />
            </div>
            <div>
              <div className="flex items-center gap-1 text-xs font-bold text-ink">
                <span>4.9 / 5.0 Rating</span>
              </div>
              <p className="text-[11px] text-ink-soft">
                Over 500+ happy homes in Dhaka
              </p>
            </div>
          </div>

          {/* Floating Badge 2: Local Craftsmanship */}
          <div className="hidden sm:flex absolute -top-4 -right-4 rounded-pill border border-line bg-white/95 px-4 py-2 shadow-card backdrop-blur-md items-center gap-2 text-xs font-bold text-ink">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Artisan Crafted</span>
          </div>
        </div>
      </div>
    </section>
  );
}
