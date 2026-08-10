import { trustItems } from "@/lib/data";

export default function TrustStrip() {
  return (
    <div className="border-b border-line">
      <div className="wrap flex flex-wrap justify-between gap-4 py-5">
        {trustItems.map((item) => (
          <div key={item.title} className="flex items-center gap-2.5 text-[13px] text-ink-soft">
            <span className="text-xl">{item.icon}</span>
            <div>
              <b className="block text-[13px] text-ink">{item.title}</b>
              {item.subtitle}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
