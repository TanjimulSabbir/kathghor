import { products as allProducts, type Product } from "@/lib/data";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";

export default function ProductGrid({
  title = "Popular Products",
  products = allProducts,
  showViewAll = true,
}: {
  title?: string;
  products?: Product[];
  showViewAll?: boolean;
}) {
  return (
    <section className="bg-bg py-14" id="products">
      <div className="wrap">
        <Reveal className="mb-7 flex items-baseline justify-between">
          <h2 className="text-2xl">{title}</h2>
          {showViewAll && (
            <a href="/shop" className="text-[13px] font-semibold text-primary-deep">
              View All →
            </a>
          )}
        </Reveal>
        <Reveal className="grid grid-cols-2 gap-3 min-[481px]:gap-[18px] min-[961px]:grid-cols-3 xl:grid-cols-4">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product.sku} product={product} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
