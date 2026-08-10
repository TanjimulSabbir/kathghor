"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/data";
import ProductCard from "./ProductCard";
import { 
  SlidersHorizontal, 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight, 
  RotateCcw, 
  X,
  PackageX
} from "lucide-react";

type SortKey = "default" | "price-asc" | "price-desc" | "name-asc";

const PER_PAGE_OPTIONS = [12, 24, 48];

export default function ShopExplorer({
  title,
  products,
}: {
  title: string;
  products: Product[];
}) {
  const [sort, setSort] = useState<SortKey>("default");
  const [perPage, setPerPage] = useState(PER_PAGE_OPTIONS[0]);
  const [page, setPage] = useState(1);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Price Extents
  const prices = products.map((p) => p.price).filter((p): p is number => p !== null);
  const minPriceCeiling = prices.length ? Math.min(...prices) : 0;
  const maxPriceCeiling = prices.length ? Math.max(...prices) : 0;

  const [minPrice, setMinPrice] = useState(minPriceCeiling);
  const [maxPrice, setMaxPrice] = useState(maxPriceCeiling);

  // Filtering Logic
  const filtered = useMemo(() => {
    const inRange = products.filter((p) => {
      if (p.price === null) return true; // Custom order items always remain visible
      return p.price >= minPrice && p.price <= maxPrice;
    });

    return [...inRange].sort((a, b) => {
      if (sort === "price-asc") return (a.price ?? Infinity) - (b.price ?? Infinity);
      if (sort === "price-desc") return (b.price ?? -Infinity) - (a.price ?? -Infinity);
      if (sort === "name-asc") return a.name.localeCompare(b.name);
      return 0;
    });
  }, [products, sort, minPrice, maxPrice]);

  // Reset Filters Handler
  const handleResetFilters = () => {
    setSort("default");
    setMinPrice(minPriceCeiling);
    setMaxPrice(maxPriceCeiling);
    setPage(1);
  };

  const isFiltered = sort !== "default" || minPrice !== minPriceCeiling || maxPrice !== maxPriceCeiling;

  // Pagination Logic
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);
  const rangeStart = filtered.length === 0 ? 0 : (currentPage - 1) * perPage + 1;
  const rangeEnd = Math.min(currentPage * perPage, filtered.length);

  return (
    <div className="wrap py-8 lg:py-12">
      
      {/* Header Section */}
      <div className="mb-8 border-b border-line pb-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">
              {title}
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-ink-soft">
              Showing <span className="font-semibold text-ink">{rangeStart}–{rangeEnd}</span> of <span className="font-semibold text-ink">{filtered.length}</span> products
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Mobile Filter Toggle Button */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="flex items-center gap-2 rounded-pill border border-line bg-white px-4 py-2 text-xs font-semibold text-ink shadow-sm transition-all hover:bg-bg min-[961px]:hidden"
            >
              <SlidersHorizontal className="h-4 w-4 text-primary" />
              <span>Filters</span>
              {isFiltered && (
                <span className="h-2 w-2 rounded-full bg-primary" />
              )}
            </button>

            {/* Per Page Selector */}
            <div className="flex items-center gap-2 text-xs text-ink-soft">
              <span className="hidden sm:inline">Show:</span>
              <div className="relative">
                <select
                  value={perPage}
                  onChange={(e) => {
                    setPerPage(Number(e.target.value));
                    setPage(1);
                  }}
                  className="appearance-none rounded-pill border border-line bg-white py-2 pl-3.5 pr-8 text-xs font-semibold text-ink focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
                >
                  {PER_PAGE_OPTIONS.map((n) => (
                    <option key={n} value={n}>
                      {n} per page
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ink-soft" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 min-[961px]:grid-cols-[280px_1fr] lg:gap-10">
        
        {/* SIDEBAR FILTER (Desktop Sticky / Mobile Drawer Overlay) */}
        <aside
          className={`fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity min-[961px]:static min-[961px]:z-auto min-[961px]:bg-transparent min-[961px]:backdrop-blur-none ${
            isMobileFilterOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none min-[961px]:opacity-100 min-[961px]:pointer-events-auto"
          }`}
          onClick={() => setIsMobileFilterOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`fixed right-0 top-0 h-full w-[300px] bg-white p-6 shadow-panel transition-transform duration-300 overflow-y-auto min-[961px]:sticky min-[961px]:top-24 min-[961px]:h-auto min-[961px]:w-full min-[961px]:rounded-card min-[961px]:border min-[961px]:border-line min-[961px]:bg-bg min-[961px]:p-6 min-[961px]:shadow-none ${
              isMobileFilterOpen ? "translate-x-0" : "translate-x-full min-[961px]:translate-x-0"
            }`}
          >
            {/* Drawer Close Button (Mobile Only) */}
            <div className="flex items-center justify-between pb-4 border-b border-line min-[961px]:hidden mb-6">
              <div className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                <SlidersHorizontal className="h-4 w-4 text-primary" />
                <span>Filters</span>
              </div>
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="rounded-full p-1 text-ink-soft hover:bg-bg hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Header with Clear Button */}
            <div className="hidden min-[961px]:flex items-center justify-between mb-6 pb-3 border-b border-line">
              <h3 className="font-display text-lg font-bold text-ink">Filter Products</h3>
              {isFiltered && (
                <button
                  onClick={handleResetFilters}
                  className="flex items-center gap-1 text-[11px] font-semibold text-primary hover:text-primary-deep transition-colors"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="mb-6">
              <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-ink-soft">
                Sort By
              </label>
              <div className="relative">
                <select
                  value={sort}
                  onChange={(e) => {
                    setSort(e.target.value as SortKey);
                    setPage(1);
                  }}
                  className="w-full appearance-none rounded-pill border border-line bg-white py-2.5 pl-3.5 pr-9 text-xs font-medium text-ink focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer shadow-sm"
                >
                  <option value="default">Default sorting</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A–Z</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ink-soft" />
              </div>
            </div>

            {/* Price Range Filter */}
            {prices.length > 0 && (
              <div className="border-t border-line pt-6">
                <div className="flex items-center justify-between mb-3">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-ink-soft">
                    Max Price (Tk)
                  </label>
                  <span className="text-xs font-bold text-primary-deep">
                    ৳{maxPrice.toLocaleString("en-BD")}
                  </span>
                </div>

                {/* Range Slider */}
                <input
                  type="range"
                  min={minPriceCeiling}
                  max={maxPriceCeiling}
                  step={500}
                  value={maxPrice}
                  onChange={(e) => {
                    setMaxPrice(Number(e.target.value));
                    setPage(1);
                  }}
                  className="w-full accent-primary cursor-pointer mb-4"
                />

                {/* Min / Max Bounds Label */}
                <div className="flex items-center justify-between text-[11px] text-ink-soft font-medium">
                  <span>৳{minPriceCeiling.toLocaleString("en-BD")}</span>
                  <span>৳{maxPriceCeiling.toLocaleString("en-BD")}</span>
                </div>
              </div>
            )}

            {/* Mobile Reset Action */}
            {isFiltered && (
              <button
                onClick={handleResetFilters}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-pill border border-line bg-white py-2.5 text-xs font-semibold text-ink shadow-sm min-[961px]:hidden"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset All Filters</span>
              </button>
            )}
          </div>
        </aside>

        {/* MAIN PRODUCT GRID */}
        <div>
          {pageItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-card border border-dashed border-line bg-white/50 px-4 py-16 text-center shadow-sm">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-line/50 text-ink-soft">
                <PackageX className="h-7 w-7" />
              </div>
              <h3 className="font-display text-lg font-bold text-ink">No products found</h3>
              <p className="mt-1 max-w-sm text-xs text-ink-soft">
                No products match your active price filters. Try adjusting your slider or clearing filters to view all products.
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-pill bg-primary px-5 py-2.5 text-xs font-semibold text-white shadow-card transition-all hover:bg-primary-deep"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Clear Filters</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-6 min-[561px]:grid-cols-3 min-[1100px]:grid-cols-4">
              {pageItems.map((product) => (
                <ProductCard key={product.sku} product={product} />
              ))}
            </div>
          )}

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-1.5">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                aria-label="Previous page"
                className="flex h-9 w-9 items-center justify-center rounded-pill border border-line bg-white text-ink transition-all hover:border-ink disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  className={`flex h-9 w-9 items-center justify-center rounded-pill text-xs font-bold transition-all ${
                    n === currentPage
                      ? "bg-ink text-white shadow-md"
                      : "border border-line bg-white text-ink-soft hover:border-ink hover:text-ink"
                  }`}
                >
                  {n}
                </button>
              ))}

              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                aria-label="Next page"
                className="flex h-9 w-9 items-center justify-center rounded-pill border border-line bg-white text-ink transition-all hover:border-ink disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}