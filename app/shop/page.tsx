import type { Metadata } from "next";
import Image from "next/image";
import ShopExplorer from "@/components/ShopExplorer";
import { products } from "@/lib/data";

export const metadata: Metadata = {
  title: "All Furniture — Kathghor",
};

export default function ShopPage() {
  return (
    <>
      <div className="relative flex h-[220px] items-center justify-center overflow-hidden min-[721px]:h-[260px]">
        <Image
          src="https://images.unsplash.com/photo-1758072328635-586f3c121af2?auto=format&fit=crop&w=1600&q=80"
          alt=""
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-ink/55" />
        <h1 className="relative font-display text-4xl font-bold text-white min-[721px]:text-5xl">
          All Furniture
        </h1>
      </div>

      <div className="wrap py-3">
        <p className="text-sm text-ink-soft">
          Home <span className="mx-1">/</span> <span className="text-ink">All Furniture</span>
        </p>
      </div>

      <ShopExplorer title="All Furniture" products={products} />
    </>
  );
}