import { siteConfig } from "@/lib/data";

export default function TopBar() {
  return (
    <div className="bg-ink text-[12.5px] text-[#EDEAE3]">
      <div className="wrap flex flex-wrap items-center justify-between gap-1.5 py-2">
        <div className="hidden gap-5 min-[821px]:flex">
          <a href="#" className="hover:text-white">Help Center</a>
          <a href="#contact" className="hover:text-white">Contact Us</a>
          <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white">
            WhatsApp Order
          </a>
        </div>
        <div className="flex items-center gap-4 text-[#B8B3A8]">
          <span>📞 {siteConfig.phone}</span>
          <span>Free delivery in Dhaka</span>
        </div>
      </div>
    </div>
  );
}
