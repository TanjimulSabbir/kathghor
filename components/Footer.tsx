import { siteConfig } from "@/lib/data";
import WhatsAppIcon from "./WhatsAppIcon";

const companyLinks = [
  { label: "About Kathghor", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Return & Refund", href: "#" },
  { label: "Terms of Service", href: "#" },
];

const helpLinks = [
  { label: "Contact Us", href: "#" },
  { label: "Showroom Location", href: "#" },
  { label: "WhatsApp Order", href: siteConfig.whatsapp, external: true },
];

const infoLinks = [
  { label: "Delivery & Warranty", href: "#" },
  { label: "Customization", href: "#" },
  { label: "FAQs", href: "#" },
];

function FooterColumn({
  heading,
  links,
}: {
  heading: string;
  links: { label: string; href: string; external?: boolean }[];
}) {
  return (
    <div>
      <h4 className="mb-4 text-[13.5px] font-semibold text-white">{heading}</h4>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target={link.external ? "_blank" : undefined}
          rel={link.external ? "noopener noreferrer" : undefined}
          className="block py-1.5 text-[13px] text-footer-muted transition-colors hover:text-white"
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="mt-5 bg-footer text-footer-text" id="contact">
      <div className="wrap grid grid-cols-1 gap-9 pt-[52px] pb-10 min-[521px]:grid-cols-2 min-[821px]:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <div className="mb-3.5 flex items-center gap-0.5 font-display text-[23px] font-bold text-white">
            Kath<span className="text-primary">ghor</span>
          </div>
          <p className="mb-1.5 text-[13px] leading-[1.7] text-footer-muted">{siteConfig.address}</p>
          <p className="mb-1.5 text-[13px] leading-[1.7] text-footer-muted">Call us: {siteConfig.phone}</p>
          <p className="mb-1.5 text-[13px] leading-[1.7] text-footer-muted">Email: {siteConfig.email}</p>
          <div className="mt-4 flex gap-2.5">
            <a
              href="#"
              aria-label="Facebook"
              className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-footer-icon text-sm transition-colors hover:border-primary hover:bg-primary"
            >
              f
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-footer-icon text-sm transition-colors hover:border-primary hover:bg-primary"
            >
              ◎
            </a>
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-footer-icon text-whatsapp transition-colors hover:border-primary hover:bg-primary hover:text-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <FooterColumn heading="The Company" links={companyLinks} />
        <FooterColumn heading="Need Help?" links={helpLinks} />
        <FooterColumn heading="Information" links={infoLinks} />
      </div>

      <div className="wrap flex flex-wrap justify-between gap-2.5 border-t border-footer-border py-5 text-[12.5px] text-footer-subtle">
        <div>© 2026 Kathghor Furniture. All rights reserved.</div>
        <div>{siteConfig.hours}</div>
      </div>
    </footer>
  );
}
