"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { formatTaka } from "@/lib/data";
import { useProductModal } from "./ProductModalProvider";
import { useCart } from "./CartProvider";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import {
  X,
  Plus,
  Minus,
  Truck,
  ShieldCheck,
  PhoneCall,
  Check,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

const WHATSAPP_NUMBER = "8801736370034";
const PHONE_DISPLAY = "+880 1736-370034";

type Tab = "description" | "specifications" | "features";

export default function ProductModal() {
  const { selected, closeProduct } = useProductModal();
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const [qty, setQty] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("description");

  // Reset local state whenever a different product is selected
  useEffect(() => {
    if (!selected) return;
    setQty(1);
    setSelectedColor(selected.colors?.[0] ?? null);
    setActiveTab("description");
  }, [selected]);

  // Handle ESC key and backdrop scroll lock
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
    setTimeout(() => setJustAdded(false), 1500);
  };

  const priceText =
    selected.price !== null ? formatTaka(selected.price) : "Price on request";
  const subtotalText =
    selected.price !== null
      ? formatTaka(selected.price * qty)
      : "Quote on visit";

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

  const hasSpecs =
    selected.specifications && selected.specifications.length > 0;
  const hasFeatures = selected.keyFeatures && selected.keyFeatures.length > 0;

  const tabs: { key: Tab; label: string; show: boolean }[] = [
    { key: "description", label: "Description", show: true },
    {
      key: "specifications",
      label: "Specifications",
      show: !!hasSpecs || !!selected.material || !!selected.dimensions,
    },
    { key: "features", label: "Key Features", show: !!hasFeatures },
  ];

  return (
    <div
      className="fixed inset-0 z-[400] flex items-center justify-center bg-ink/60 p-3 sm:p-6 backdrop-blur-md transition-opacity duration-300 overflow-y-auto"
      onClick={closeProduct}
      role="dialog"
      aria-modal="true"
      aria-label={selected.name}
    >
      <div
        className="relative my-auto w-full max-w-[920px] rounded-card border border-line bg-white shadow-panel overflow-hidden transition-all duration-300 animate-reveal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Floating Close Button */}
        <button
          onClick={closeProduct}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink-soft shadow-card transition-all hover:bg-ink hover:text-white hover:scale-105 backdrop-blur-md"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 min-[721px]:grid-cols-2">
          {/* IMAGE CONTAINER */}
          <div className="relative aspect-square min-[721px]:aspect-auto min-[721px]:h-full min-[721px]:min-h-[500px] bg-bg overflow-hidden group">
            {selected.badge && (
              <span
                className={`absolute top-4 left-4 z-20 rounded-pill px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm ${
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
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              priority
            />

            {/* Quick Trust Overlay Badge */}
            <div className="absolute bottom-4 left-4 z-20 hidden sm:flex items-center gap-1.5 rounded-pill bg-white/90 px-3 py-1 text-[11px] font-semibold text-ink shadow-sm backdrop-blur-md border border-line/50">
              <ShieldCheck className="h-3.5 w-3.5 text-sage" />
              <span>3-Year Frame Warranty</span>
            </div>
          </div>

          {/* BUY BOX & DETAILS */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Product Category & Title */}
              <div className="mb-2 inline-flex items-center gap-2 rounded-pill bg-bg border border-line px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-ink-soft">
                <span>{selected.productType}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink mb-1">
                {selected.name}
              </h2>
              <p className="mb-4 text-xs text-ink-soft font-mono">
                SKU: {selected.sku}
              </p>

              {/* Pricing Display */}
              <div className="mb-5 p-3.5 rounded-2xl bg-bg/50 border border-line/60 flex items-baseline justify-between">
                <div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-2xl font-bold font-display text-ink">
                      {priceText}
                    </span>
                    {selected.wasPrice && (
                      <span className="text-sm text-ink-soft line-through">
                        {formatTaka(selected.wasPrice)}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-ink-soft">
                    Excluding local delivery & VAT
                  </span>
                </div>
                {selected.price !== null && (
                  <div className="text-right">
                    <span className="block text-[10px] uppercase font-bold text-ink-soft">
                      Total
                    </span>
                    <span className="text-sm font-bold text-primary">
                      {subtotalText}
                    </span>
                  </div>
                )}
              </div>

              {/* Color Selector */}
              {selected.colors && selected.colors.length > 0 && (
                <div className="mb-5">
                  <div className="mb-2 text-xs font-semibold text-ink flex items-center justify-between">
                    <span>Finish / Color:</span>
                    <span className="text-primary font-bold">
                      {selectedColor}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selected.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`rounded-pill border px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                          selectedColor === color
                            ? "border-primary bg-primary text-white shadow-sm"
                            : "border-line bg-white text-ink-soft hover:border-ink/50 hover:text-ink"
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              {selected.price !== null && (
                <div className="mb-6 flex items-center gap-4">
                  <span className="text-xs font-semibold text-ink">
                    Quantity:
                  </span>
                  <div className="flex items-center rounded-pill border border-line bg-bg p-0.5">
                    <button
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink shadow-sm transition-transform active:scale-95 hover:bg-bg"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-10 text-center text-xs font-bold text-ink">
                      {qty}
                    </span>
                    <button
                      onClick={() => setQty((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink shadow-sm transition-transform active:scale-95 hover:bg-bg"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* Call to Action Buttons */}
              <div className="flex flex-col gap-2 min-[380px]:flex-row">
                {/* Add to Cart Button */}
                <button
                  onClick={handleAddToCart}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-pill font-semibold text-[11px] sm:text-xs py-2.5 px-3 shadow-card transition-all duration-200 ${
                    justAdded
                      ? "bg-sage text-white"
                      : "bg-ink hover:bg-ink/90 text-white active:scale-[0.98]"
                  }`}
                >
                  {justAdded ? (
                    <>
                      <Check className="h-3.5 w-3.5 shrink-0" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
                      <span>{selected.ctaLabel ?? "Add to Cart"}</span>
                    </>
                  )}
                </button>

                {/* WhatsApp Button */}
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-pill bg-whatsapp hover:bg-whatsapp-deep text-white font-semibold text-[11px] sm:text-xs py-2.5 px-3 shadow-wa transition-all duration-200 active:scale-[0.98]"
                  aria-label={`Order ${selected.name} on WhatsApp`}
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 fill-current shrink-0" />
                  <span>Order via WhatsApp</span>
                </a>
              </div>

              {/* Direct Phone Assistance */}
              <a
                href={`tel:${WHATSAPP_NUMBER}`}
                className="mt-3 flex items-center justify-center gap-1.5 text-xs text-ink-soft hover:text-primary transition-colors"
              >
                <PhoneCall className="h-3 w-3" />
                <span>
                  Need quick assistance? Call <b>{PHONE_DISPLAY}</b>
                </span>
              </a>
            </div>

            {/* Shipping Info Banner */}
            {selected.shippingTime && (
              <div className="mt-6 rounded-2xl bg-bg border border-line/80 p-3.5 flex items-start gap-3 text-xs leading-relaxed text-ink-soft">
                <Truck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-ink">Shipping Time: </span>
                  {selected.shippingTime}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* DETAILS TABS SECTION */}
        <div className="border-t border-line bg-white p-6 sm:p-8">
          {/* Applications Tags */}
          {selected.application && selected.application.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-2">
              {selected.application.map((tag) => (
                <span
                  key={tag}
                  className="rounded-pill bg-bg border border-line px-3 py-1 text-[11px] font-medium text-ink-soft"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Navigation Tab Buttons */}
          <div className="mb-5 flex gap-6 border-b border-line">
            {tabs
              .filter((t) => t.show)
              .map((t) => (
                <button
                  key={t.key}
                  onClick={() => setActiveTab(t.key)}
                  className={`relative pb-3 text-xs sm:text-sm font-bold transition-colors ${
                    activeTab === t.key
                      ? "text-primary"
                      : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {t.label}
                  {activeTab === t.key && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-primary" />
                  )}
                </button>
              ))}
          </div>

          {/* TAB 1: DESCRIPTION */}
          {activeTab === "description" && (
            <p className="text-xs sm:text-sm leading-relaxed text-ink-soft max-w-3xl">
              {selected.description ??
                "Handcrafted with solid wood precision and built for lifelong durability. Reach out directly for full custom dimensions, stain variations, or bulk residential quotes in Dhaka."}
            </p>
          )}

          {/* TAB 2: SPECIFICATIONS */}
          {activeTab === "specifications" && (
            <dl className="grid grid-cols-1 gap-x-8 gap-y-2 text-xs sm:text-sm min-[560px]:grid-cols-2">
              {(selected.specifications ?? []).map((spec) => (
                <div
                  key={spec.label}
                  className="flex justify-between border-b border-line/60 py-2"
                >
                  <dt className="text-ink-soft">{spec.label}</dt>
                  <dd className="font-semibold text-ink">{spec.value}</dd>
                </div>
              ))}
              {!hasSpecs && selected.material && (
                <div className="flex justify-between border-b border-line/60 py-2">
                  <dt className="text-ink-soft">Material</dt>
                  <dd className="font-semibold text-ink">
                    {selected.material}
                  </dd>
                </div>
              )}
              {!hasSpecs && selected.dimensions && (
                <div className="flex justify-between border-b border-line/60 py-2">
                  <dt className="text-ink-soft">Dimensions</dt>
                  <dd className="font-semibold text-ink">
                    {selected.dimensions}
                  </dd>
                </div>
              )}
            </dl>
          )}

          {/* TAB 3: KEY FEATURES */}
          {activeTab === "features" && (
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm leading-relaxed text-ink-soft">
              {(selected.keyFeatures ?? []).map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-primary shrink-0 mt-1" />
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
