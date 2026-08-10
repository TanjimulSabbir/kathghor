import Image from "next/image";
import { categories } from "@/lib/data";
import Reveal from "./Reveal";

export default function CategoryTiles() {
  return (
    <section className="py-14" id="collections">
      <div className="wrap">
        <Reveal className="mb-7 flex items-baseline justify-between">
          <h2 className="text-2xl">Shop by Room</h2>
          <a href="#products" className="text-[13px] font-semibold text-primary-deep">
            View All →
          </a>
        </Reveal>
        <Reveal className="grid grid-cols-2 gap-4 min-[821px]:grid-cols-4">
          {categories.map((cat) => (
            <div key={cat.label} className="group relative aspect-square overflow-hidden rounded-card">
              <Image
                src={cat.image}
                alt={cat.label}
                fill
                className="object-cover transition-transform duration-[400ms] group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/75 via-transparent to-transparent p-4 font-display text-[14.5px] font-semibold text-white">
                {cat.label}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
