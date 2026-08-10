import { siteConfig } from "@/lib/data";
import WhatsAppIcon from "./WhatsAppIcon";

export default function FloatingWhatsApp() {
  return (
    <a
      href={siteConfig.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-[22px] right-[22px] z-[180] flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-wa transition-transform duration-200 hover:scale-[1.08]"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
