import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { categoryPages, products } from "@/lib/data";
import ProductGrid from "@/components/ProductGrid";

type Params = { slug: string };

export function generateStaticParams() {
  return categoryPages.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = categoryPages.find((c) => c.slug === slug);
  return { title: category ? `${category.title} — Kathghor` : "Kathghor" };
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const category = categoryPages.find((c) => c.slug === slug);
  if (!category) notFound();

  return (
    <div>
      <div className="bg-white wrap py-3">
        <p className="text-sm text-ink-soft">
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <span className="mx-1">/</span>
          {category.parent}
          <span className="mx-1">/</span>
          <span className="text-ink">{category.title}</span>
        </p>
      </div>
      {/* Products aren't tagged by category yet, so every category page shows
          the full catalogue for now — swap `products` for a filtered list
          once products carry a `category` field. */}
      <ProductGrid title={category.title} products={products} showViewAll={false} />
    </div>
  );
}
