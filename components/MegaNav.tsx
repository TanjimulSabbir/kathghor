import Link from "next/link";
import { megaNav } from "@/lib/data";

export default function MegaNav() {
  return (
    <nav className="hidden border-b border-line bg-white min-[961px]:block">
      <div className="wrap flex items-center gap-0.5">
        {megaNav.map((item) =>
          item.columns ? (
            <div key={item.label} className="group relative">
              <Link
                href={item.href}
                className="flex items-center gap-1.5 px-4 py-3.5 text-[13.5px] font-semibold text-ink transition-colors group-hover:text-primary-deep"
              >
                {item.label}
                <span className="text-[9px] text-ink-soft">▾</span>
              </Link>
              <div className="absolute top-full left-0 z-50 hidden min-w-[520px] gap-9 rounded-b-xl border border-line bg-white p-6 shadow-panel group-hover:flex">
                {item.columns.map((col) => (
                  <div key={col.heading}>
                    <h4 className="mb-3 text-xs uppercase tracking-wide text-primary-deep">
                      {col.heading}
                    </h4>
                    {col.links.map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        className="block py-1.5 text-[13.5px] text-ink-soft transition-colors hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <Link
              key={item.label}
              href={item.href}
              className="px-4 py-3.5 text-[13.5px] font-semibold text-ink transition-colors hover:text-primary-deep"
            >
              {item.label}
            </Link>
          )
        )}
      </div>
    </nav>
  );
}
