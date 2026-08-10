"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/data";
import ProductCard from "./ProductCard";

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

  const prices = products.map((p) => p.price).filter((p): p is number => p !== null);
  const minPrice = prices.length ? Math.min(...prices) : 0;
  const maxPriceCeiling = prices.length ? Math.max(...prices) : 0;
  const [maxPrice, setMaxPrice] = useState(maxPriceCeiling);

  const filtered = useMemo(() => {
    const inRange = products.filter((p) => p.price === null || p.price <= maxPrice);

    return [...inRange].sort((a, b) => {
      if (sort === "price-asc") return (a.price ?? Infinity) - (b.price ?? Infinity);
      if (sort === "price-desc") return (b.price ?? -Infinity) - (a.price ?? -Infinity);
      if (sort === "name-asc") return a.name.localeCompare(b.name);
      return 0;
    });
  }, [products, sort, maxPrice]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);
  const rangeStart = filtered.length === 0 ? 0 : (currentPage - 1) * perPage + 1;
  const rangeEnd = Math.min(currentPage * perPage, filtered.length);

  return (
    <div className="wrap grid grid-cols-1 gap-10 py-10 min-[961px]:grid-cols-[260px_1fr] min-[961px]:gap-12">
      {/* filters sidebar */}
      <aside className="min-[961px]:sticky min-[961px]:top-24 min-[961px]:self-start">
        <div className="rounded-2xl border border-line bg-bg p-6">
          <h3 className="mb-5 font-display text-lg font-bold text-ink">Filters</h3>

          <div className="mb-6">
            <label className="mb-2.5 block text-[11px] font-bold uppercase tracking-wider text-ink-soft">
              Sort By
            </label>
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value as SortKey);
                  setPage(1);
                }}
                className="w-full appearance-none rounded-lg border border-line bg-white py-2.5 pl-3.5 pr-9 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                <option value="default">Default sorting</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A–Z</option>
              </select>
              <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] text-ink-soft">
                ▾
              </span>
            </div>
          </div>

          {prices.length > 0 && (
            <div className="border-t border-line pt-6">
              <label className="mb-2.5 block text-[11px] font-bold uppercase tracking-wider text-ink-soft">
                Price Range
              </label>
              <div className="mb-3 text-[15px] font-semibold text-primary-deep">
                Tk {minPrice.toLocaleString("en-BD")} – Tk {maxPrice.toLocaleString("en-BD")}
              </div>
              <input
                type="range"
                min={minPrice}
                max={maxPriceCeiling}
                value={maxPrice}
                onChange={(e) => {
                  setMaxPrice(Number(e.target.value));
                  setPage(1);
                }}
                className="w-full accent-primary"
              />
            </div>
          )}
        </div>
      </aside>

      {/* grid */}
      <div>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
          <div>
            <h2 className="font-display text-[26px] font-bold leading-tight text-ink">
              {title}
            </h2>
            {filtered.length > 0 && (
              <p className="mt-1 text-[13px] text-ink-soft">
                Showing {rangeStart}–{rangeEnd} of {filtered.length} products
              </p>
            )}
          </div>

          <div className="flex items-center gap-2.5 text-sm text-ink-soft">
            <span>Show:</span>
            <div className="relative">
              <select
                value={perPage}
                onChange={(e) => {
                  setPerPage(Number(e.target.value));
                  setPage(1);
                }}
                className="appearance-none rounded-lg border border-line bg-white py-2 pl-3 pr-8 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                {PER_PAGE_OPTIONS.map((n) => (
                  <option key={n} value={n}>
                    {n} per page
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-ink-soft">
                ▾
              </span>
            </div>
          </div>
        </div>

        {pageItems.length === 0 ? (
          <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-line py-20 text-center">
            <p className="text-sm font-medium text-ink">No products match this price range.</p>
            <p className="text-xs text-ink-soft">Try widening the price slider on the left.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 min-[561px]:grid-cols-3 min-[961px]:grid-cols-4">
            {pageItems.map((product) => (
              <ProductCard key={product.sku} product={product} />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink-soft transition-colors hover:border-ink hover:text-ink disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line disabled:hover:text-ink-soft"
            >
              ‹
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                onClick={() => setPage(n)}
                className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                  n === currentPage
                    ? "bg-ink text-white"
                    : "border border-line text-ink-soft hover:border-ink hover:text-ink"
                }`}
              >
                {n}
              </button>
            ))}

            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink-soft transition-colors hover:border-ink hover:text-ink disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line disabled:hover:text-ink-soft"
            >
              ›
            </button>
          </div>
        )}
      </div>
    </div>
  );
}