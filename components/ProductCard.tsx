"use client";

import { useState } from "react";
import Image from "next/image";
import { formatTaka, type Product } from "@/lib/data";
import { useCart } from "./CartProvider";
import { useProductModal } from "./ProductModalProvider";

function CartPlusIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      <path d="M16 10h4M18 8v4" />
    </svg>
  );
}

const COLOR_SWATCH: Record<string, string> = {
  "Natural Oak": "#c9a876",
  Walnut: "#5c4128",
  "Mahogany Natural": "#5a2e1e",
  Espresso: "#3b2a20",
  "Natural Teak": "#a9793f",
  "Mango Wood Natural": "#b3763f",
  Charcoal: "#3a3a3a",
  "Natural Acacia": "#b98a52",
  "Charcoal Grey": "#4a4a4a",
  "Sand Beige": "#d8c7a8",
  Olive: "#5f6b3e",
  Black: "#1a1a1a",
  "Grey Mesh": "#8a8a8a",
  "Natural Wood": "#c1985f",
};

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { openProduct } = useProductModal();
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.stopPropagation();
    addItem();
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <div
      onClick={() => openProduct(product)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter") openProduct(product);
      }}
      className="group relative cursor-pointer overflow-hidden rounded-card border border-line bg-white transition-all duration-[250ms] hover:-translate-y-[3px] hover:shadow-card"
    >
      <div className="relative aspect-square overflow-hidden bg-bg">
        {product.badge && (
          <span
            className={`absolute top-2 left-2 z-10 rounded-[5px] px-2 py-[3px] text-[9.5px] font-bold uppercase tracking-wide text-white ${
              product.badge.variant === "sale" ? "bg-sale" : "bg-sage"
            }`}
          >
            {product.badge.label}
          </span>
        )}

        <button
          onClick={handleAddToCart}
          aria-label={justAdded ? "Added to cart" : `Add ${product.name} to cart`}
          className={`absolute top-2 right-2 z-10 flex h-8 w-8 items-center justify-center rounded-full shadow-sm transition-all duration-200 ${
            justAdded
              ? "bg-sage text-white"
              : "bg-white/90 text-ink-soft hover:scale-110 hover:bg-white hover:text-ink"
          }`}
        >
          {justAdded ? "✓" : <CartPlusIcon />}
        </button>

        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-[400ms] group-hover:scale-105"
        />
      </div>

      <div className="p-2.5">
        <div className="mb-0.5 truncate text-[9.5px] uppercase tracking-wide text-ink-soft">
          {product.productType}
        </div>
        <h4 className="mb-1.5 line-clamp-2 text-[13px] font-semibold leading-snug">
          {product.name}
        </h4>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5">
            {product.price !== null ? (
              <>
                <span className="text-[13.5px] font-bold text-ink">
                  {formatTaka(product.price)}
                </span>
                {product.wasPrice && (
                  <span className="text-[10.5px] text-ink-soft line-through">
                    {formatTaka(product.wasPrice)}
                  </span>
                )}
              </>
            ) : (
              <span className="text-[13.5px] font-bold text-ink">Quote on visit</span>
            )}
          </div>

          {product.colors && product.colors.length > 0 && (
            <div className="flex -space-x-1">
              {product.colors.slice(0, 3).map((color) => (
                <span
                  key={color}
                  title={color}
                  className="h-3 w-3 rounded-full border border-white shadow-sm"
                  style={{ backgroundColor: COLOR_SWATCH[color] ?? "#c9c2b4" }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}