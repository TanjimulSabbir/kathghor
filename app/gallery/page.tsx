import type { Metadata } from "next";
import Image from "next/image";
import { categories, products } from "@/lib/data";

export const metadata: Metadata = {
  title: "Photo Gallery — Kathghor",
};

export default function GalleryPage() {
  const images = [
    ...categories.map((c) => ({ src: c.image, alt: c.label })),
    ...products.map((p) => ({ src: p.image, alt: p.name })),
  ];

  return (
    <div className="wrap py-10">
      <h1 className="mb-2 text-[28px]">Photo Gallery</h1>
      <p className="mb-8 text-sm text-ink-soft">
        A look at rooms and pieces we&apos;ve made — showroom in Uttara, or on WhatsApp.
      </p>
      <div className="grid grid-cols-2 gap-3 min-[641px]:grid-cols-3 min-[961px]:grid-cols-4">
        {images.map((img, i) => (
          <div key={`${img.src}-${i}`} className="relative aspect-square overflow-hidden rounded-card bg-bg">
            <Image src={img.src} alt={img.alt} fill className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
