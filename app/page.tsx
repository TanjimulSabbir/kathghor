import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import CategoryTiles from "@/components/CategoryTiles";
import ProductGrid from "@/components/ProductGrid";
import WhatsAppBanner from "@/components/WhatsAppBanner";
import ShowroomSection from "@/components/ShowRoom";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <CategoryTiles />
      <ProductGrid />
      <ShowroomSection youtubeId="dQw4w9WgXcQ" />
      <WhatsAppBanner />
    </>
  );
}
