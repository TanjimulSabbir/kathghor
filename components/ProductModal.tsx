"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { formatTaka } from "@/lib/data";
import { useProductModal } from "./ProductModalProvider";
import { useCart } from "./CartProvider";

const WHATSAPP_NUMBER = "8801736370034";
const PHONE_DISPLAY = "+880 1736-370034";

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12.004 2c-5.514 0-9.99 4.475-9.99 9.99 0 1.76.46 3.483 1.334 5.001L2 22l5.145-1.334a9.96 9.96 0 0 0 4.859 1.24h.004c5.514 0 9.99-4.476 9.99-9.991 0-2.669-1.04-5.176-2.928-7.063A9.935 9.935 0 0 0 12.004 2zm0 18.153h-.003a8.106 8.106 0 0 1-4.135-1.133l-.297-.176-3.055.792.816-2.978-.193-.306a8.128 8.128 0 0 1-1.246-4.362c0-4.49 3.654-8.144 8.147-8.144a8.09 8.09 0 0 1 5.762 2.39 8.09 8.09 0 0 1 2.385 5.76c0 4.49-3.654 8.157-8.181 8.157z" />
    </svg>
  );
}

type Tab = "description" | "specifications" | "features";

export default function ProductModal() {
  const { selected, closeProduct } = useProductModal();
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const [qty, setQty] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("description");

  // reset local per-open state whenever a different product is selected
  useEffect(() => {
    if (!selected) return;
    setQty(1);
    setSelectedColor(selected.colors?.[0] ?? null);
    setActiveTab("description");
  }, [selected]);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeProduct();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selected, closeProduct]);

  if (!selected) return null;

  const handleAddToCart = () => {
    addItem();
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const priceText =
    selected.price !== null ? formatTaka(selected.price) : "Price on request";
  const subtotalText =
    selected.price !== null ? formatTaka(selected.price * qty) : "Quote on visit";

  const waMessage = [
    `Hi, I'd like to order this product:`,
    ``,
    `*${selected.name}*`,
    `SKU: ${selected.sku}`,
    selectedColor ? `Color: ${selectedColor}` : null,
    `Quantity: ${qty}`,
    `Price: ${priceText}`,
    ``,
    `Could you confirm availability and delivery details?`,
  ]
    .filter(Boolean)
    .join("\n");

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMessage)}`;

  const hasSpecs = selected.specifications && selected.specifications.length > 0;
  const hasFeatures = selected.keyFeatures && selected.keyFeatures.length > 0;

  const tabs: { key: Tab; label: string; show: boolean }[] = [
    { key: "description", label: "Description", show: true },
    { key: "specifications", label: "Specifications", show: !!hasSpecs },
    { key: "features", label: "Key Features", show: !!hasFeatures },
  ];

  return (
    <div
      className="fixed inset-0 z-[400] flex items-start justify-center overflow-y-auto bg-ink/50 p-4 py-8"
      onClick={closeProduct}
      role="dialog"
      aria-modal="true"
      aria-label={selected.name}
    >
      <div
        className="relative w-full max-w-[920px] rounded-2xl bg-white shadow-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={closeProduct}
          aria-label="Close"
          className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-lg text-ink-soft shadow-sm transition-colors hover:bg-bg hover:text-ink"
        >
          ✕
        </button>

        <div className="grid grid-cols-1 min-[721px]:grid-cols-2">
          {/* image */}
          <div className="relative aspect-square min-[721px]:aspect-auto min-[721px]:h-full min-[721px]:min-h-[480px]">
            {selected.badge && (
              <span
                className={`absolute top-3 left-3 z-10 rounded-[5px] px-[9px] py-1 text-[10.5px] font-bold uppercase tracking-wide text-white ${
                  selected.badge.variant === "sale" ? "bg-sale" : "bg-sage"
                }`}
              >
                {selected.badge.label}
              </span>
            )}
            <Image
              src={selected.image}
              alt={selected.name}
              fill
              className="rounded-t-2xl object-cover min-[721px]:rounded-l-2xl min-[721px]:rounded-tr-none"
            />
          </div>

          {/* buy box */}
          <div className="p-6 min-[721px]:p-8">
            <div className="mb-1.5 text-[11px] uppercase tracking-wide text-ink-soft">
              {selected.productType}
            </div>
            <h3 className="mb-1 text-[22px] leading-tight">{selected.name}</h3>
            <div className="mb-4 text-xs text-ink-soft">SKU: {selected.sku}</div>

            <div className="mb-1 flex items-center gap-2.5">
              <span className="text-xl font-bold text-ink">{priceText}</span>
              {selected.wasPrice && (
                <span className="text-sm text-ink-soft line-through">
                  {formatTaka(selected.wasPrice)}
                </span>
              )}
            </div>
            <div className="mb-5 text-[11px] text-ink-soft">Excluding VAT and tax</div>

            {selected.colors && selected.colors.length > 0 && (
              <div className="mb-5">
                <div className="mb-1.5 text-xs font-medium text-ink-soft">
                  Color: <span className="text-ink">{selectedColor}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selected.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                        selectedColor === color
                          ? "border-ink bg-ink text-white"
                          : "border-line text-ink-soft hover:border-ink hover:text-ink"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {selected.price !== null && (
              <div className="mb-5 flex items-center gap-4">
                <div className="flex items-center rounded-lg border border-line">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-9 w-9 items-center justify-center text-ink-soft hover:text-ink"
                  >
                    −
                  </button>
                  <span className="w-8 text-center text-sm font-medium text-ink">{qty}</span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="flex h-9 w-9 items-center justify-center text-ink-soft hover:text-ink"
                  >
                    +
                  </button>
                </div>
                <div className="text-xs text-ink-soft">
                  Subtotal: <span className="font-semibold text-ink">{subtotalText}</span>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-2.5 min-[400px]:flex-row">
              <button onClick={handleAddToCart} className="btn-cart flex-1">
                {justAdded ? "Added ✓" : selected.ctaLabel ?? "Add to Cart"}
              </button>
               <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1ebe5b] focus:outline-none focus:ring-2 focus:ring-[#25D366]/50"
                aria-label={`Order ${selected.name} on WhatsApp`}
              >
               
                <WhatsAppIcon />
                Order on WhatsApp
              </a>
            </div>
            <a
              href={`tel:${WHATSAPP_NUMBER}`}
              className="mt-2 block text-center text-xs text-ink-soft underline underline-offset-2 hover:text-ink"
            >
              Or call {PHONE_DISPLAY}
            </a>

            {selected.shippingTime && (
              <div className="mt-5 rounded-lg bg-bg p-3 text-xs leading-relaxed text-ink-soft">
                <span className="font-semibold text-ink">Shipping Time — </span>
                {selected.shippingTime}
              </div>
            )}
          </div>
        </div>

        {/* details tabs */}
        <div className="border-t border-line p-6 min-[721px]:p-8">
          {selected.application && selected.application.length > 0 && (
            <div className="mb-5 flex flex-wrap gap-2">
              {selected.application.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-bg px-3 py-1 text-[11px] text-ink-soft"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="mb-4 flex gap-6 border-b border-line">
            {tabs
              .filter((t) => t.show)
              .map((t) => (
                <button
                  key={t.key}
                  onClick={() => setActiveTab(t.key)}
                  className={`-mb-px border-b-2 pb-2.5 text-sm font-medium transition-colors ${
                    activeTab === t.key
                      ? "border-ink text-ink"
                      : "border-transparent text-ink-soft hover:text-ink"
                  }`}
                >
                  {t.label}
                </button>
              ))}
          </div>

          {activeTab === "description" && (
            <p className="text-sm leading-relaxed text-ink-soft">
              {selected.description ??
                "Crafted with attention to detail and built to last. Reach out for full specifications, bulk pricing, or delivery availability in your area."}
            </p>
          )}

          {activeTab === "specifications" && (
            <dl className="grid grid-cols-1 gap-x-8 gap-y-2 text-sm min-[560px]:grid-cols-2">
              {(selected.specifications ?? []).map((spec) => (
                <div key={spec.label} className="flex gap-2 border-b border-line/60 py-2">
                  <dt className="w-32 shrink-0 text-ink-soft">{spec.label}</dt>
                  <dd className="text-ink">{spec.value}</dd>
                </div>
              ))}
              {!hasSpecs && selected.material && (
                <div className="flex gap-2 border-b border-line/60 py-2">
                  <dt className="w-32 shrink-0 text-ink-soft">Material</dt>
                  <dd className="text-ink">{selected.material}</dd>
                </div>
              )}
              {!hasSpecs && selected.dimensions && (
                <div className="flex gap-2 border-b border-line/60 py-2">
                  <dt className="w-32 shrink-0 text-ink-soft">Dimensions</dt>
                  <dd className="text-ink">{selected.dimensions}</dd>
                </div>
              )}
            </dl>
          )}

          {activeTab === "features" && (
            <ul className="space-y-2 text-sm leading-relaxed text-ink-soft">
              {(selected.keyFeatures ?? []).map((feature) => (
                <li key={feature} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}