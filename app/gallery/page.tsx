"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { categories, products } from "@/lib/data";
import { Sparkles, Eye, X, ChevronLeft, ChevronRight, Filter, WholeWord } from "lucide-react";

type GalleryItem = {
  src: string;
  alt: string;
  category: "category" | "product";
  typeLabel?: string;
  aspect: string; // for masonry effect
};

export default function GalleryPage() {
  const [selectedFilter, setSelectedFilter] = useState<"all" | "category" | "product">("all");
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  // Merge & Format Image Data
  const allImages: GalleryItem[] = [
    ...categories.map((c, i) => ({
      src: c.image,
      alt: c.label,
      category: "category" as const,
      typeLabel: "Collection",
      aspect: i % 3 === 0 ? "aspect-[4/5]" : i % 2 === 0 ? "aspect-square" : "aspect-[4/3]",
    })),
    ...products.map((p, i) => ({
      src: p.image,
      alt: p.name,
      category: "product" as const,
      typeLabel: p.productType,
      aspect: i % 4 === 0 ? "aspect-[4/5]" : "aspect-square",
    })),
  ];

  // Filter Images
  const filteredImages = allImages.filter(
    (img) => selectedFilter === "all" || img.category === selectedFilter
  );

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeImageIndex === null) return;
      if (e.key === "Escape") setActiveImageIndex(null);
      if (e.key === "ArrowRight")
        setActiveImageIndex((prev) => (prev !== null && prev < filteredImages.length - 1 ? prev + 1 : 0));
      if (e.key === "ArrowLeft")
        setActiveImageIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : filteredImages.length - 1));
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeImageIndex, filteredImages.length]);

  return (
    <div className="py-12 bg-bg/40 min-h-screen">
      <div className="wrap max-w-site mx-auto px-4 sm:px-6">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-pill bg-primary/10 border border-primary/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
              <WholeWord className="h-3 w-3 text-primary" />
              <span>Craftsmanship Showcase</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-2">
              Photo Gallery
            </h1>
            <p className="text-xs sm:text-sm text-ink-soft max-w-xl leading-relaxed">
              Explore our handcrafted furniture catalog and showroom pieces. Visit our Uttara showroom or reach out directly on WhatsApp for custom orders.
            </p>
          </div>

          {/* FILTER TABS */}
          <div className="flex items-center gap-1.5 rounded-pill bg-white border border-line p-1 shadow-sm shrink-0">
            {[
              { key: "all", label: "All Works" },
              { key: "category", label: "Categories" },
              { key: "product", label: "Products" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setSelectedFilter(tab.key as any)}
                className={`rounded-pill px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                  selectedFilter === tab.key
                    ? "bg-ink text-white shadow-card"
                    : "text-ink-soft hover:text-ink hover:bg-bg"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* GALLERY GRID */}
        <div className="columns-1 min-[480px]:columns-2 min-[768px]:columns-3 min-[1024px]:columns-4 gap-4 space-y-4">
          {filteredImages.map((img, i) => (
            <div
              key={`${img.src}-${i}`}
              onClick={() => setActiveImageIndex(i)}
              className={`group relative overflow-hidden rounded-card border border-line bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-card cursor-pointer break-inside-avoid ${img.aspect}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Hover Dark Overlay & Info */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-between p-4 z-10">
                <div className="flex justify-end">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-transform group-hover:scale-110">
                    <Eye className="h-4 w-4" />
                  </span>
                </div>

                <div>
                  {img.typeLabel && (
                    <span className="text-[10px] font-bold text-primary uppercase tracking-wider block mb-0.5">
                      {img.typeLabel}
                    </span>
                  )}
                  <h3 className="text-xs sm:text-sm font-bold text-white tracking-wide">
                    {img.alt}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* LIGHTBOX MODAL */}
      {activeImageIndex !== null && (
        <div
          className="fixed inset-0 z-[500] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-md animate-reveal"
          onClick={() => setActiveImageIndex(null)}
        >
          {/* Close Button */}
          <button
            onClick={() => setActiveImageIndex(null)}
            className="absolute top-5 right-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white hover:text-ink transition-all"
            aria-label="Close Preview"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Previous Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveImageIndex((prev) =>
                prev !== null && prev > 0 ? prev - 1 : filteredImages.length - 1
              );
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white hover:text-ink transition-all"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Image Container */}
          <div
            className="relative max-w-4xl max-h-[85vh] w-full aspect-square sm:aspect-[4/3] rounded-card overflow-hidden bg-bg border border-white/20 shadow-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={filteredImages[activeImageIndex].src}
              alt={filteredImages[activeImageIndex].alt}
              fill
              priority
              className="object-contain"
            />
            
            {/* Image Caption */}
            <div className="absolute bottom-0 inset-x-0 bg-ink/80 p-4 text-center text-white backdrop-blur-sm border-t border-white/10">
              <p className="text-xs font-bold uppercase text-primary tracking-wider mb-0.5">
                {filteredImages[activeImageIndex].typeLabel || "Kathghor Collection"}
              </p>
              <h4 className="text-sm font-semibold">
                {filteredImages[activeImageIndex].alt}
              </h4>
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveImageIndex((prev) =>
                prev !== null && prev < filteredImages.length - 1 ? prev + 1 : 0
              );
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white hover:text-ink transition-all"
            aria-label="Next image"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </div>
  );
}