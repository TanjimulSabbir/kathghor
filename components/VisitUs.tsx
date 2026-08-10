import { siteConfig } from "@/lib/data";
import WhatsAppIcon from "./WhatsAppIcon";

export default function VisitUs() {
  const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    siteConfig.address,
  )}`;

  return (
    <section className="border-t border-line bg-bg py-14">
      <div className="wrap grid grid-cols-1 items-center gap-8 min-[721px]:grid-cols-2">
        <div>
          <h2 className="mb-3 font-display text-3xl font-bold text-ink">
            Visit Our Showroom
          </h2>
          <p className="mb-6 text-sm leading-relaxed text-ink-soft">
            See the pieces in person, feel the wood finish, and talk sizing with
            our team face-to-face — no appointment needed.
          </p>

          <dl className="space-y-3 text-sm">
            <div className="flex gap-3">
              <dt className="w-20 shrink-0 font-semibold text-ink">Address</dt>
              <dd className="text-ink-soft">{siteConfig.address}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-20 shrink-0 font-semibold text-ink">Hours</dt>
              <dd className="text-ink-soft">{siteConfig.hours}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-20 shrink-0 font-semibold text-ink">Phone</dt>
              <dd className="text-ink-soft">{siteConfig.phone}</dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-col gap-2.5 min-[400px]:flex-row">
            <button>
              <a
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center rounded-lg border border-ink px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
              >
                Get Directions
              </a>
            </button>
            <button>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-whatsapp px-4 py-2.5 text-sm font-semibold text-white"
              >
                <WhatsAppIcon />
                Message Us
              </a>
            </button>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
          <iframe
            src={`https://www.google.com/maps?q=${encodeURIComponent(
              siteConfig.address,
            )}&output=embed`}
            title="Kathghor showroom location"
            className="absolute inset-0 h-full w-full"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
