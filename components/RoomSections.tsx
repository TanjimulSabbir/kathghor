import { products, roomSections } from "@/lib/data";
import ProductGrid from "./ProductGrid";

export default function RoomSections() {
  return (
    <>
      {roomSections.map((room) => {
        const roomProducts = room.skus
          .map((sku) => products.find((p) => p.sku === sku))
          .filter((p): p is NonNullable<typeof p> => p !== undefined);

        if (roomProducts.length === 0) return null;

        return (
          <ProductGrid
            key={room.title}
            title={room.title}
            products={roomProducts}
            showViewAll={false}
          />
        );
      })}
    </>
  );
}
