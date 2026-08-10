import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import CategoryTiles from "@/components/CategoryTiles";
import ProductGrid from "@/components/ProductGrid";
import WhatsAppBanner from "@/components/WhatsAppBanner";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <CategoryTiles />
      <ProductGrid />
      <WhatsAppBanner />
    </>
  );
}
