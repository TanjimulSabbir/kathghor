"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "./CartProvider";
import MobileDrawer from "./MobileDrawer";
import {
  Search,
  User,
  ShoppingBag,
  X,
  ChevronRight,
  MessageCircle,
} from "lucide-react";
import { products } from "@/lib/data";

export default function Header() {
  const router = useRouter();
  const { count } = useCart();

  // Search State
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  // Refs for outside click detection on both searchbars
  const desktopSearchRef = useRef<HTMLDivElement>(null);
  const mobileSearchRef = useRef<HTMLDivElement>(null);

  // Filter products based on search input
  const filteredProducts =
    query.trim() === ""
      ? []
      : products.filter((product) => {
          const searchTerm = query.toLowerCase();
          return (
            product.name.toLowerCase().includes(searchTerm) ||
            product.sku.toLowerCase().includes(searchTerm) ||
            product.productType.toLowerCase().includes(searchTerm) ||
            (product.description &&
              product.description.toLowerCase().includes(searchTerm))
          );
        });

  // Handle outside click to close dropdown (Mobile + Desktop)
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        desktopSearchRef.current &&
        !desktopSearchRef.current.contains(event.target as Node) &&
        mobileSearchRef.current &&
        !mobileSearchRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle keyboard navigation (Escape to close)
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  // Reusable Search Results Dropdown Component
  const renderSearchResults = () => {
    if (!isOpen || query.trim() === "") return null;

    return (
      <div className="absolute left-0 right-0 top-full mt-2 max-h-[380px] sm:max-h-[420px] overflow-y-auto rounded-card border border-line bg-white p-3 shadow-panel transition-all animate-reveal z-[110]">
        <div className="flex items-center justify-between px-2 pb-2 mb-2 border-b border-line text-[11px] font-semibold text-ink-soft uppercase tracking-wider">
          <span>Matching Products</span>
          <span>{filteredProducts.length} Found</span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="p-6 text-center text-xs text-ink-soft">
            <p className="font-medium text-ink mb-1">
              No matching furniture found
            </p>
            <p>Try searching for "Dining", "Chair", or "Custom"</p>
          </div>
        ) : (
          <div className="space-y-1.5">
            {filteredProducts.map((product) => (
              <div
                key={product.sku}
                onClick={() => {
                  setIsOpen(false);
                  setQuery("");
                  router.push(
                    `/product/${product.name.toLowerCase().replace(/\s+/g, "-")}`,
                  );
                }}
                className="group flex items-center gap-3 rounded-pill p-2 transition-colors hover:bg-bg cursor-pointer"
              >
                {/* Thumbnail */}
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-pill border border-line bg-bg">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-bold text-primary uppercase tracking-wider block">
                    {product.productType}
                  </span>
                  <h4 className="text-xs font-semibold text-ink truncate group-hover:text-primary transition-colors">
                    {product.name}
                  </h4>
                  <span className="text-[10px] text-ink-soft font-mono">
                    SKU: {product.sku}
                  </span>
                </div>

                {/* Price / CTA Tag */}
                <div className="text-right shrink-0">
                  {product.price !== null ? (
                    <span className="text-xs font-bold text-ink block">
                      ৳{product.price.toLocaleString("en-BD")}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-whatsapp-deep bg-whatsapp/10 px-2 py-0.5 rounded-pill">
                      <MessageCircle className="h-3 w-3" />
                      Custom Quote
                    </span>
                  )}
                </div>

                <ChevronRight className="h-4 w-4 text-ink-soft opacity-0 transition-opacity group-hover:opacity-100 hidden sm:block" />
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <header className="sticky top-0 z-[100] border-b border-line bg-white/95 backdrop-blur-md transition-all">
      <div className="wrap flex items-center justify-between gap-4 sm:gap-6 py-3.5">
        {/* Mobile Navigation Drawer */}
        <MobileDrawer />

        {/* Brand Logo */}
        <div className="flex items-center gap-0.5 font-display text-2xl sm:text-[25px] font-bold tracking-tight">
          <Link href="/" className="transition-opacity hover:opacity-90">
            Kath<span className="text-primary">ghor</span>
          </Link>
        </div>

        {/* DESKTOP SEARCH BAR */}
        <div
          ref={desktopSearchRef}
          className="relative hidden max-w-[500px] flex-1 min-[821px]:block"
        >
          <div className="relative flex items-center rounded-pill border border-line bg-bg px-3.5 py-2 transition-all duration-200 focus-within:border-primary focus-within:bg-white focus-within:shadow-card">
            <Search className="h-4 w-4 text-ink-soft shrink-0 mr-2.5" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsOpen(true);
              }}
              onFocus={() => setIsOpen(true)}
              onKeyDown={handleKeyDown}
              placeholder="Search handcrafted furniture, chairs, custom sizes..."
              className="w-full border-none bg-transparent text-xs sm:text-[13.5px] text-ink outline-none placeholder:text-ink-soft/80"
            />
            {query && (
              <button
                onClick={() => {
                  setQuery("");
                  setIsOpen(false);
                }}
                className="p-1 text-ink-soft hover:text-ink transition-colors"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Render Dropdown for Desktop */}
          {renderSearchResults()}
        </div>

        {/* RIGHT ACTION BUTTONS */}
        <div className="flex items-center gap-4 sm:gap-6 text-[13px]">
          {/* Account Link */}
          <Link
            href="/login"
            className="flex items-center gap-2 text-ink-soft transition-colors hover:text-ink group"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-bg border border-line transition-colors group-hover:border-ink group-hover:bg-white">
              <User className="h-4 w-4 text-ink" />
            </div>
            <span className="hidden text-xs font-medium sm:inline">
              Sign in
            </span>
          </Link>

          {/* Interactive Cart Icon */}
          <button
            onClick={() => router.push("/cart")}
            className="relative flex items-center gap-2 text-ink-soft transition-colors hover:text-ink group"
            aria-label="Shopping Cart"
          >
            <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-bg border border-line transition-colors group-hover:border-ink group-hover:bg-white">
              <ShoppingBag className="h-4 w-4 text-ink" />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white shadow-sm animate-reveal">
                  {count}
                </span>
              )}
            </div>
            <span className="hidden text-xs font-medium sm:inline">Cart</span>
          </button>
        </div>
      </div>

      {/* MOBILE SEARCH BAR & DROPDOWN */}
      <div
        ref={mobileSearchRef}
        className="relative px-4 pb-3 min-[821px]:hidden"
      >
        <div className="relative flex items-center rounded-pill border border-line bg-bg px-3.5 py-2 focus-within:border-primary focus-within:bg-white focus-within:shadow-card transition-all">
          <Search className="h-4 w-4 text-ink-soft shrink-0 mr-2" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder="Search furniture, chairs..."
            className="w-full border-none bg-transparent text-xs text-ink outline-none placeholder:text-ink-soft/80"
          />
          {query && (
            <button
              onClick={() => {
                setQuery("");
                setIsOpen(false);
              }}
              className="p-1 text-ink-soft hover:text-ink transition-colors"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Render Dropdown for Mobile */}
        {renderSearchResults()}
      </div>
    </header>
  );
}
