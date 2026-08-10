import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import CategoryTiles from "@/components/CategoryTiles";
import ProductGrid from "@/components/ProductGrid";
import ShowroomSection from "@/components/ShowRoom";
import VisitUs from "@/components/VisitUs";
import WhatsAppBanner from "@/components/WhatsAppBanner";
import { products } from "@/lib/data";
import Testimonials from "@/components/Testimonial";
import FAQSection from "@/components/FAQ";
import RoomSections from "@/components/RoomSections";

export default function Home() {
  const newArrivals = products.filter((p) => p.badge?.variant === "new");

  return (
    <>
      <Hero />
      <TrustStrip />
      <CategoryTiles />
      <ProductGrid />
      {newArrivals.length > 0 && (
        <ProductGrid
          title="New Arrivals"
          products={newArrivals}
          showViewAll={false}
        />
      )}
      <RoomSections />
      <Testimonials />
      <ShowroomSection youtubeId="dQw4w9WgXcQ" />
      <FAQSection />
      <VisitUs />
      <WhatsAppBanner />
    </>
  );
}
