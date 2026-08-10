import type { Metadata } from "next";
import ProductGrid from "@/components/ProductGrid";

export const metadata: Metadata = {
  title: "All Furniture — Kathghor",
};

export default function ShopPage() {
  return (
    <>
      <div className="wrap py-3">
        <p className="text-sm text-ink-soft">
          Home <span className="mx-1">/</span> <span className="text-ink">All Furniture</span>
        </p>
      </div>
      <ProductGrid title="All Furniture" showViewAll={false} />
    </>
  );
}
