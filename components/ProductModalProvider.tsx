"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Product } from "@/lib/data";

type ProductModalContextValue = {
  selected: Product | null;
  openProduct: (product: Product) => void;
  closeProduct: () => void;
};

const ProductModalContext = createContext<ProductModalContextValue | null>(null);

export function ProductModalProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <ProductModalContext.Provider
      value={{
        selected,
        openProduct: (product) => setSelected(product),
        closeProduct: () => setSelected(null),
      }}
    >
      {children}
    </ProductModalContext.Provider>
  );
}

export function useProductModal() {
  const ctx = useContext(ProductModalContext);
  if (!ctx) throw new Error("useProductModal must be used inside <ProductModalProvider>");
  return ctx;
}
