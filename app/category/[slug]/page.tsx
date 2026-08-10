import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { categoryPages, products } from "@/lib/data";
import ShopExplorer from "@/components/ShopExplorer";

type Params = { slug: string };

// Category-appropriate hero images — falls back to a neutral shot if a
// parent isn't listed here yet.
const HERO_IMAGE_BY_PARENT: Record<string, string> = {
  "Home Furniture":
    "https://images.unsplash.com/photo-1758072328635-586f3c121af2?auto=format&fit=crop&w=1600&q=80",
  "Office Furniture":
    "https://images.unsplash.com/photo-1755436612984-cb18dd2efbf6?auto=format&fit=crop&w=1600&q=80",
  Shop: "https://images.unsplash.com/photo-1755288556391-c4911fa13627?auto=format&fit=crop&w=1600&q=80",
};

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

  const heroImage =
    HERO_IMAGE_BY_PARENT[category.parent] ?? HERO_IMAGE_BY_PARENT.Shop;

  return (
    <div>
      <div className="relative flex h-[220px] items-center justify-center overflow-hidden min-[721px]:h-[260px]">
        <Image src={heroImage} alt="" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-ink/55" />
        <h1 className="relative font-display text-4xl font-bold text-white min-[721px]:text-5xl">
          {category.title}
        </h1>
      </div>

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
      <ShopExplorer title={category.title} products={products} />
    </div>
  );
}