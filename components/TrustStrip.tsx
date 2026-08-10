import { trustItems } from "@/lib/data";

export default function TrustStrip() {
  return (
    <div className="border-b border-line bg-white/50">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-5">
        {trustItems.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="flex items-center gap-3 text-[13px] text-ink-soft">
              {/* Modern Icon Wrapper Badge */}
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-pill bg-primary/10 text-primary border border-primary/15">
                <Icon className="h-4 w-4" />
              </div>

              <div>
                <b className="block text-[13px] font-bold text-ink leading-snug">
                  {item.title}
                </b>
                <span className="text-[11px] text-ink-soft">{item.subtitle}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}