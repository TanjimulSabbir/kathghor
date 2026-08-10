import { siteConfig } from "@/lib/data";
import { Phone, MessageCircle, HelpCircle, Mail, Truck } from "lucide-react";

export default function TopBar() {
  return (
    <div className="bg-ink text-[10px] md:text-[11px] text-footer-text border-b border-footer-border tracking-wide">
      <div className="wrap flex flex-wrap items-center justify-between gap-2 py-2.5 px-4">
        {/* Left Navigation Links */}
        <div className="hidden items-center gap-6 min-[821px]:flex">
          <a
            href="#"
            className="flex items-center gap-1.5 transition-colors duration-200 hover:text-white"
          >
            <HelpCircle className="h-3.5 w-3.5 text-footer-muted" />
            <span>Help Center</span>
          </a>

          <a
            href="#contact"
            className="flex items-center gap-1.5 transition-colors duration-200 hover:text-white"
          >
            <Mail className="h-3.5 w-3.5 text-footer-muted" />
            <span>Contact Us</span>
          </a>

          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-1.5 text-whatsapp transition-colors duration-200 hover:text-whatsapp-deep font-medium"
          >
            <MessageCircle className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110" />
            <span>WhatsApp Order</span>
          </a>
        </div>

        {/* Right Info Highlights */}
        <div className="flex w-full min-[821px]:w-auto items-center justify-between min-[821px]:justify-end gap-5">
          {/* Phone Number */}
          <a
            href={`tel:${siteConfig.phone}`}
            className="flex items-center gap-1.5 transition-colors duration-200 hover:text-white text-white/90"
          >
            <Phone className="h-3.5 w-3.5 text-primary" />
            <span className="text-[10px] md:text-[11px]">{siteConfig.phone}</span>
          </a>

          {/* Free Delivery Tag */}
          <div className="flex items-center gap-1.5 rounded-pill bg-white/[0.04] px-3 py-1 border border-white/5 text-footer-text">
            <Truck className="h-3.5 w-3.5 text-sage" />
            <span className="text-[10px] md:text-[11px] font-medium tracking-wide uppercase text-stone-200">
              Free delivery in Dhaka
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
