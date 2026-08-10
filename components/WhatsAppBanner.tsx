import { siteConfig } from "@/lib/data";
import WhatsAppIcon from "./WhatsAppIcon";
import Reveal from "./Reveal";

export default function WhatsAppBanner() {
  return (
    <section className="py-14">
      <div className="wrap">
        <Reveal className="flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-whatsapp p-[26px_22px] text-white min-[641px]:p-[34px_40px]">
          <div>
            <h3 className="mb-1.5 text-[22px] text-white">Have questions before ordering?</h3>
            <p className="text-[13.5px] text-white/90">
              Message us directly — real answers, no chatbot, usually within minutes.
            </p>
          </div>
          <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-wa-white">
            <WhatsAppIcon />
            Chat Now
          </a>
        </Reveal>
      </div>
    </section>
  );
}
